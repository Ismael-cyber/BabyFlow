// =========================================================
// BABYFLOW EXTRAS — OFFLINE, VITAMINA, VACINAS, CLIMA E TUMMY TIME
// =========================================================

const CHAVE_OFFLINE_QUEUE = "babyflow-offline-queue-v1";
const CHAVE_CFG_VITAMINA = "babyflow-vitamina-cfg-v1";
const HORA_INICIO_ALERTAS = 7; // Sem alertas rotineiros entre 00:00 e 06:59

window.sincronizandoOffline = false;
let snapshotRegistrosCache = new Map();

function escaparHtmlSeguro(txt) {
  return String(txt || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function atualizarSnapshotLocal() {
  if (typeof registros === "undefined" || !Array.isArray(registros)) return;
  snapshotRegistrosCache = new Map(registros.map(r => [r.id, JSON.stringify(r)]));
}

// ---------------------------------------------------------
// 1. MODO OFFLINE + FILA SEGURA + RESUMO AO RECONECTAR
// ---------------------------------------------------------
function lerFilaOffline() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_OFFLINE_QUEUE)) || {
      ativo: false,
      inicioTs: 0,
      upserts: {},
      deletes: [],
      configPendente: false
    };
  } catch {
    return { ativo: false, inicioTs: 0, upserts: {}, deletes: [], configPendente: false };
  }
}

function salvarFilaOffline(fila) {
  localStorage.setItem(CHAVE_OFFLINE_QUEUE, JSON.stringify(fila));
}

function atualizarBadgeOffline() {
  let badge = document.getElementById("bannerStatusOffline");
  if (!badge) {
    badge = document.createElement("div");
    badge.id = "bannerStatusOffline";
    badge.className = "banner-offline oculto";
    document.body.prepend(badge);
  }
  const fila = lerFilaOffline();
  const qtdPend = Object.keys(fila.upserts).length + fila.deletes.length;
  if (!navigator.onLine) {
    const desde = fila.inicioTs ? ` desde ${formatarHora(new Date(fila.inicioTs))}` : "";
    badge.classList.remove("oculto");
    badge.textContent = `Sem internet${desde} • salvando no aparelho (${qtdPend} alteração(ões) na fila)`;
  } else {
    badge.classList.add("oculto");
  }
}

function registrarDiferencasNaFilaOffline() {
  const fila = lerFilaOffline();
  if (!fila.inicioTs) fila.inicioTs = Date.now();
  fila.ativo = true;
  fila.configPendente = true;

  const mapaAtual = new Map(registros.map(r => [r.id, r]));

  for (const [id, reg] of mapaAtual.entries()) {
    const antes = snapshotRegistrosCache.get(id);
    if (!antes || antes !== JSON.stringify(reg)) {
      fila.upserts[id] = reg;
      fila.deletes = fila.deletes.filter(d => d !== id);
    }
  }

  for (const idAntigo of snapshotRegistrosCache.keys()) {
    if (!mapaAtual.has(idAntigo)) {
      delete fila.upserts[idAntigo];
      if (!fila.deletes.includes(idAntigo)) fila.deletes.push(idAntigo);
    }
  }

  salvarFilaOffline(fila);
  atualizarBadgeOffline();
}

function mostrarModalResumoOffline(inicioTs, fimTs, itensUpsert, qtdDeletes) {
  let modal = document.getElementById("modalResumoOffline");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "modalResumoOffline";
    modal.className = "modal-offline-overlay";
    document.body.appendChild(modal);
  }

  const mamadas = itensUpsert.filter(r => r.evento === "Mamou").length;
  const sonos = itensUpsert.filter(r => ehEventoDormir(r.evento) || ehEventoDespertar(r.evento)).length;
  const fraldas = itensUpsert.filter(r => ["Xixi", "Cocô", "Xixi + Cocô", "Troca de roupa"].includes(r.evento)).length;
  const atividades = itensUpsert.filter(r => ["Tummy time", "No ninho", "No colo"].includes(r.evento)).length;

  const todosOrdenados = [...itensUpsert].sort((a, b) => (a.timestamp || a.id) - (b.timestamp || b.id));
  const durMin = inicioTs ? Math.max(1, Math.round((fimTs - inicioTs) / 60000)) : 0;

  modal.innerHTML = `
    <div class="modal-offline-card">
      <span class="etiqueta">CONEXÃO RESTABELECIDA</span>
      <h3>Resumo do período offline</h3>
      <p style="font-size:13px; color:var(--cinza); margin:4px 0 12px;">
        ${inicioTs ? `De ${formatarHora(new Date(inicioTs))} até ${formatarHora(new Date(fimTs))} (${formatarDuracao(durMin)})` : "Alterações enviadas para a nuvem."}
      </p>
      <div class="resumo-offline-chips">
        <span>Mamadas: <strong>${mamadas}</strong></span>
        <span>Sono/Despertar: <strong>${sonos}</strong></span>
        <span>Fralda/Roupa: <strong>${fraldas}</strong></span>
        <span>Atividades: <strong>${atividades}</strong></span>
        ${qtdDeletes > 0 ? `<span>Excluídos: <strong>${qtdDeletes}</strong></span>` : ""}
      </div>
      <div class="lista-offline-resumo">
        ${todosOrdenados.length
          ? todosOrdenados.map(r => `<div><strong>${r.data.split("-").reverse().slice(0, 2).join("/")} ${r.horario}</strong> — ${escaparHtmlSeguro(r.evento)}${r.obs ? ` <small>(${escaparHtmlSeguro(r.obs)})</small>` : ""}</div>`).join("")
          : "<div>Nenhuma nova entrada registrada no período.</div>"}
      </div>
      <button type="button" id="btnFecharResumoOffline" class="btn-criar-evento" style="width:100%; justify-content:center; margin-top:12px;">
        Entendi, fechar resumo
      </button>
    </div>
  `;
  modal.style.display = "flex";
  document.getElementById("btnFecharResumoOffline").addEventListener("click", () => {
    modal.style.display = "none";
  });
}

async function sincronizarFilaOfflineESeguir() {
  if (!navigator.onLine || typeof sb === "undefined" || typeof familiaIdAtual === "undefined" || !familiaIdAtual || window.sincronizandoOffline) {
    return;
  }

  const fila = lerFilaOffline();
  const listaUpserts = Object.values(fila.upserts);
  const temAlgoLocal = listaUpserts.length > 0 || fila.deletes.length > 0 || fila.configPendente;
  if (!temAlgoLocal) return;

  window.sincronizandoOffline = true;

  try {
    if (listaUpserts.length > 0) {
      const payload = listaUpserts.map(r => ({
        id: r.id,
        familia_id: familiaIdAtual,
        criado_por: (typeof usuarioAtual !== "undefined" && usuarioAtual?.id) || null,
        timestamp_ms: r.timestamp || r.id,
        evento: r.evento,
        horario: r.horario,
        data: r.data,
        obs: r.obs || "",
        duracao_minutos: r.duracaoMinutos || 0,
        mama: r.mama || "",
        ml: r.ml || "",
        local_sono: r.localSono || "",
        tipo_sono: r.tipoSono || "",
        remedio_nome: r.remedioNome || ""
      }));
      await sb.from("registros_rotina").upsert(payload);
    }

    if (fila.deletes.length > 0) {
      await sb.from("registros_rotina")
        .delete()
        .eq("familia_id", familiaIdAtual)
        .in("id", fila.deletes);
    }

    if (fila.configPendente) {
      await sb.from("configuracoes_familia").upsert({
        familia_id: familiaIdAtual,
        nome_bebe: perfilBebe.nome || "",
        data_nascimento: perfilBebe.nascimento || null,
        fase_bebe: selectFase.value,
        estado: localUsuario.estado || "SP",
        cidade: localUsuario.cidade || "",
        remedios,
        crono_atual: cronoAtual,
        updated_at: new Date().toISOString()
      });
    }

    const inicioOfflineTs = fila.inicioTs;
    const qtdDeletes = fila.deletes.length;

    localStorage.removeItem(CHAVE_OFFLINE_QUEUE);
    window.sincronizandoOffline = false;
    await carregarDadosDoBanco();
    atualizarSnapshotLocal();

    if (listaUpserts.length > 0 || qtdDeletes > 0) {
      mostrarModalResumoOffline(inicioOfflineTs, Date.now(), listaUpserts, qtdDeletes);
    }
  } catch (err) {
    console.error("Erro na sincronização pós-offline:", err);
  } finally {
    window.sincronizandoOffline = false;
    atualizarBadgeOffline();
  }
}

// Intercepta salvar() para registrar diferenças enquanto estiver sem internet
const salvarAnteriorExtras = window.salvar;
window.salvar = function () {
  if (!navigator.onLine) {
    registrarDiferencasNaFilaOffline();
    if (typeof salvarLocalOriginal === "function") {
      salvarLocalOriginal();
    }
    atualizarSnapshotLocal();
    return;
  }
  if (typeof salvarAnteriorExtras === "function") {
    salvarAnteriorExtras();
  }
  atualizarSnapshotLocal();
};

window.addEventListener("offline", () => {
  const fila = lerFilaOffline();
  if (!fila.inicioTs) {
    fila.inicioTs = Date.now();
    fila.ativo = true;
    salvarFilaOffline(fila);
  }
  atualizarBadgeOffline();
});

window.addEventListener("online", () => {
  atualizarBadgeOffline();
  setTimeout(sincronizarFilaOfflineESeguir, 1200);
});

// ---------------------------------------------------------
// 2. CONFIGURAÇÃO DO LEMBRETE INSISTENTE DA VITAMINA
// ---------------------------------------------------------
function lerCfgVitamina() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_CFG_VITAMINA)) || {
      horaInicio: "09:00",
      intervaloMin: 60
    };
  } catch {
    return { horaInicio: "09:00", intervaloMin: 60 };
  }
}

function injetarCardConfigVitamina() {
  const pagConfig = document.getElementById("pagina-config");
  if (!pagConfig || document.getElementById("cardCfgVitaminaInsistente")) return;
  const cfg = lerCfgVitamina();
  const card = document.createElement("div");
  card.id = "cardCfgVitaminaInsistente";
  card.className = "card-config";
  card.innerHTML = `
    <span class="etiqueta">LEMBRETE INSISTENTE DE VITAMINA</span>
    <p style="font-size:13px; color:var(--cinza); margin:4px 0 10px;">
      O aviso começa no horário abaixo (nunca na madrugada) e volta a lembrar até você marcar como dado.
    </p>
    <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:end;">
      <label style="font-size:12px; font-weight:600; display:flex; flex-direction:column; gap:4px;">
        Começar às:
        <input type="time" id="cfgVitHoraInicio" value="${cfg.horaInicio}">
      </label>
      <label style="font-size:12px; font-weight:600; display:flex; flex-direction:column; gap:4px;">
        Repetir a cada:
        <select id="cfgVitIntervalo">
          ${[30, 45, 60, 90, 120].map(m => `<option value="${m}" ${Number(cfg.intervaloMin) === m ? "selected" : ""}>${m} min</option>`).join("")}
        </select>
      </label>
      <button type="button" id="btnSalvarCfgVit" class="btn-criar-evento">Salvar horário</button>
    </div>
    <small id="statusCfgVit" style="display:block; margin-top:6px; color:var(--cinza);"></small>
  `;
  pagConfig.appendChild(card);

  document.getElementById("btnSalvarCfgVit").addEventListener("click", () => {
    const novo = {
      horaInicio: document.getElementById("cfgVitHoraInicio").value || "09:00",
      intervaloMin: Number(document.getElementById("cfgVitIntervalo").value || 60)
    };
    localStorage.setItem(CHAVE_CFG_VITAMINA, JSON.stringify(novo));
    document.getElementById("statusCfgVit").textContent =
      `Salvo! Lembrando a partir das ${novo.horaInicio} a cada ${novo.intervaloMin} min até marcar como dado.`;
    atualizarTela();
  });
}

window.marcarVitaminaComoDadaRapido = function (nomeVit) {
  const agora = new Date();
  registrar("Vitamina / Remédio", {
    dataCustom: agora,
    remedioNomeCustom: nomeVit,
    obsCustom: `${nomeVit} • Marcado pelo lembrete`
  });
  salvar();
  atualizarTela();
};

// ---------------------------------------------------------
// 3. TUMMY TIME E SUGESTÕES PRÁTICAS VARIADAS POR FASE
// ---------------------------------------------------------
function obterOrientacaoTummyPorIdade(idadeMeses) {
  if (idadeMeses < 1) {
    return {
      meta: "Sessões curtinhas de 1 a 2 min (ou até 3–5 min conforme o bebê tolera), repetidas 2 a 3 vezes ao dia, sempre acordado e supervisionado.",
      dica: "Comece de bruços sobre o seu peito ou antebraço enquanto ele está alerta. Fale pertinho e movimente suavemente o rosto ou um objeto a 20–30 cm para estimular o movimento do pescoço."
    };
  }
  if (idadeMeses < 3) {
    return {
      meta: "Evoluir aos poucos até somar 15 a 30 min por dia, divididos em sessões curtas ao longo do dia.",
      dica: "Os melhores momentos costumam ser depois da troca de fralda ou de uma soneca (evite logo após mamar). Fique na altura dos olhos dele, converse bastante e troque os brinquedos se ele cansar."
    };
  }
  if (idadeMeses < 6) {
    return {
      meta: "Buscar progredir até 60 min ou mais por dia, somando várias sessões curtas.",
      dica: "Coloque-o em superfície firme com os bracinhos à frente e brinquedos ao alcance lateral para estimular erguer bem a cabeça, apoiar antebraços e começar a rolar."
    };
  }
  return {
    meta: "Manter 60+ min diários de brincadeira livre no chão, sempre supervisionado e sem telas.",
    dica: "Afaste um brinquedo favorito alguns centímetros para incentivar deslocamento (arrastar ou engatinhar) e varie posições entre bruços e sentado."
  };
}

const SUGESTOES_ATIVIDADES_RICAS = [
  {
    titulo: "Conversa face a face e leitura de expressões",
    desc: "Deite ou sente a cerca de 20–30 cm do rosto do bebê, fale devagar, sorria e espere ele responder com sons ou olhares antes de falar de novo. Isso fortalece vínculo, atenção e os primeiros sons da linguagem."
  },
  {
    titulo: "Exploração sonora suave",
    desc: "Use um chocalho leve ou sua própria voz cantando baixinho de um lado e depois do outro. Dê alguns segundos para ele virar a cabeça na direção do som e se localizar no ambiente."
  },
  {
    titulo: "Banho de luz natural e rotina visual",
    desc: "Leve o bebê perto de uma janela arejada pela manhã (sem sol direto no rosto) para ajudar o relógio biológico a diferenciar dia e noite — ótimo hábito para melhorar o sono noturno."
  },
  {
    titulo: "Massagem relaxante nas perninhas e pés",
    desc: "Em um ambiente quentinho e calmo (por exemplo, após o banho), faça movimentos suaves no sentido das coxas para os pés e mexa as perninhas tipo bicicletinha. Ajuda a relaxar e aliviar gases."
  },
  {
    titulo: "Estímulo visual de contraste",
    desc: "Mostre um livro ou cartão com alto contraste (ou um brinquedo de cores marcantes) a 20–30 cm e mova bem devagar para os lados. Pare quando ele desviar o olhar — sinal de que já teve estímulo suficiente."
  }
];

function obterHorasHabitualmenteAcordado() {
  const acordadoPorHora = {};
  const blocos = typeof extrairBlocosSonoCompletos === "function" ? extrairBlocosSonoCompletos() : [];
  if (blocos.length < 3) return null;

  for (let h = 7; h <= 20; h++) acordadoPorHora[h] = { acordado: 0, dormindo: 0 };

  const registrosAcordado = registros.filter(r =>
    ["Acordou", "Despertou da soneca", "Mamou", "Tummy time", "No ninho", "No colo"].includes(r.evento)
  );
  for (const r of registrosAcordado) {
    const h = new Date(r.timestamp || r.id).getHours();
    if (acordadoPorHora[h]) acordadoPorHora[h].acordado++;
  }
  for (const b of blocos) {
    const passos = Math.min(24, Math.ceil((b.duracao || 0) / 60));
    for (let i = 0; i < passos; i++) {
      const h = new Date(b.tsInicio + i * 3600000).getHours();
      if (acordadoPorHora[h]) acordadoPorHora[h].dormindo++;
    }
  }
  return acordadoPorHora;
}

// ---------------------------------------------------------
// 4. PREPARO PARA VACINAS (CALENDÁRIO PNI 2026)
// ---------------------------------------------------------
const GUIA_VACINAS_2026 = [
  {
    chave: "2m",
    idadeMeses: 2,
    titulo: "Vacinas de 2 meses",
    vacinas: "Penta (1ª dose), VIP/Pólio (1ª dose), Rotavírus humano (1ª dose oral) e Pneumocócica conjugada (VPC20 ou VPC10, conforme transição da unidade)",
    importancia: "Protegem contra difteria, tétano, coqueluche, hepatite B, Haemophilus influenzae b, paralisia infantil, diarreia grave por rotavírus e doenças pneumocócicas invasivas.",
    antes: "Leve caderneta e documento; vista roupa fácil de abrir nas perninhas; não dê antitérmico preventivamente antes da vacina sem orientação do pediatra.",
    depois: "Ofereça o peito durante ou logo após a picada (mamalgesia ajuda a reduzir a dor). Use compressa fria (não gelada) por 10–15 min no local, sem massagear e sem pomadas. Antitérmico apenas se febre passar de 38,5 °C ou conforme pediatra. Na Rotavírus, mantenha lavagem adequada das mãos após trocas de fralda (se cuspir ou vomitar a dose, não se repete)."
  },
  {
    chave: "3m",
    idadeMeses: 3,
    titulo: "Vacina de 3 meses",
    vacinas: "Meningocócica C conjugada (1ª dose)",
    importancia: "Previne doenças meningocócicas (como meningite e infecções graves) causadas pelo sorogrupo C.",
    antes: "Confirme horário da sala de vacina e leve a caderneta atualizada.",
    depois: "Amamente ou dê bastante colo logo após. Se houver inchaço ou dor local, use compressa fria sem massagear nem passar pomada; medicação somente conforme orientação pediátrica."
  },
  {
    chave: "4m",
    idadeMeses: 4,
    titulo: "Vacinas de 4 meses",
    vacinas: "Penta (2ª dose), VIP (2ª dose), Rotavírus humano (2ª dose oral) e Pneumocócica conjugada (VPC10/VPC20, 2ª dose)",
    importancia: "Reforça e consolida a proteção do esquema básico contra doenças respiratórias, intestinais e neurológicas graves.",
    antes: "Vista macacão ou calça fácil de tirar e leve a caderneta para checar o intervalo de 60 dias desde a 1ª dose.",
    depois: "Mamalgesia, compressa fria sem massagem e bastante colo. Mantenha lavagem cuidadosa das mãos após cada troca de fralda após a dose oral de Rotavírus."
  },
  {
    chave: "5m",
    idadeMeses: 5,
    titulo: "Vacina de 5 meses",
    vacinas: "Meningocócica C conjugada (2ª dose)",
    importancia: "Completa o esquema inicial de proteção contra doença meningocócica do sorogrupo C.",
    antes: "Separe caderneta de vacinação e documento.",
    depois: "Costuma ser bem tolerada; ofereça colo e observe dor local ou sonolência nas próximas 24–48h."
  },
  {
    chave: "6m",
    idadeMeses: 6,
    titulo: "Vacinas de 6 meses",
    vacinas: "Penta (3ª dose), VIP (3ª dose), Influenza trivalente (1ª dose) e Covid-19 (1ª dose)",
    importancia: "Fecha o esquema básico da Penta e da Pólio e inicia a proteção contra gripe e formas graves de Covid-19.",
    antes: "Na primeira vez que toma Influenza, são 2 doses com intervalo de 30 dias.",
    depois: "Colo, mamalgesia, compressa fria se houver dor no local e acompanhamento de temperatura por 24–48h."
  },
  {
    chave: "7m",
    idadeMeses: 7,
    titulo: "Vacinas de 7 meses",
    vacinas: "Covid-19 (2ª dose) e Influenza (2ª dose, se primeira vez)",
    importancia: "Dá sequência à proteção inicial contra gripe e Covid-19.",
    antes: "Verifique o intervalo de 30 dias desde a 1ª dose da Influenza.",
    depois: "Ofereça leite/líquidos em livre demanda e observe conforto e humor."
  },
  {
    chave: "9m",
    idadeMeses: 9,
    titulo: "Vacinas de 9 meses",
    vacinas: "Febre Amarela (1ª dose) e Covid-19 (3ª dose, se Pfizer Baby/Comirnaty)",
    importancia: "Protege contra febre amarela e completa a 3ª dose infantil de Covid-19 quando indicado no esquema.",
    antes: "Confirme na caderneta qual vacina de Covid-19 foi usada e avise se o bebê estiver com febre ou mal-estar no dia.",
    depois: "Observe irritabilidade leve ou dor no local; procure orientação médica em caso de febre alta ou persistente."
  },
  {
    chave: "12m",
    idadeMeses: 12,
    titulo: "Vacinas de 12 meses",
    vacinas: "Reforço Pneumocócica (VPC10/VPC20), Reforço Meningocócica ACWY conjugada e Tríplice Viral SCR (1ª dose)",
    importancia: "Amplia a proteção contra meningite pelos sorogrupos A, C, W e Y, doenças pneumocócicas, sarampo, caxumba e rubéola.",
    antes: "Leve a caderneta completa para conferir todas as doses do primeiro ano.",
    depois: "A Tríplice Viral pode causar reação tardia leve; ofereça colo, hidratação e consulte o pediatra se notar febre ou incômodo persistente."
  },
  {
    chave: "15m",
    idadeMeses: 15,
    titulo: "Vacinas de 15 meses",
    vacinas: "DTP (1º reforço), VIP (1º reforço), Hepatite A (dose única) e Tetra Viral (SCR + varicela)",
    importancia: "Mantém a imunidade contra difteria, tétano, coqueluche, pólio, hepatite A, sarampo, caxumba, rubéola e catapora.",
    antes: "Leve um brinquedo ou livro favorito para distrair durante a ida à sala de vacina.",
    depois: "Compressa fria sem massagem em caso de dor/vermelhidão local e bastante conforto e hidratação."
  }
];

function obterProximasVacinasGuia() {
  if (!perfilBebe.nascimento) return [];
  const nasc = parseDataLocal(perfilBebe.nascimento);
  const hoje = new Date();
  const idadeDias = Math.floor((hoje - nasc) / 86400000);
  if (idadeDias < 0) return [];

  return GUIA_VACINAS_2026.map(item => {
    const alvo = new Date(nasc);
    alvo.setMonth(alvo.getMonth() + item.idadeMeses);
    const faltamDias = Math.ceil((alvo - hoje) / 86400000);
    return { ...item, faltamDias, dataPrevista: alvo };
  }).filter(v => v.faltamDias >= -7 && v.faltamDias <= 21);
}

// ---------------------------------------------------------
// 5. CLIMA: ROUPA POR PEÇA + SINAIS DE FRIO/CALOR (SBP)
// ---------------------------------------------------------
function detectarTemperaturaAtual() {
  if (typeof window.temperaturaClimaAtual === "number" && !Number.isNaN(window.temperaturaClimaAtual)) {
    return window.temperaturaClimaAtual;
  }
  const candidatos = document.querySelectorAll("[id*='clima'], [id*='temp'], [class*='clima'], [class*='temp']");
  for (const el of candidatos) {
    const m = (el.textContent || "").match(/(-?\d{1,2}(?:[.,]\d)?)\s*°\s*C/i);
    if (m) return Number(m[1].replace(",", "."));
  }
  return null;
}

function obterGuiaRoupasPorTemperatura(tempC) {
  if (tempC > 28) {
    return {
      faixa: "Acima de 28 °C (calor intenso)",
      dia: "Fralda + body de manga curta (algodão fino ou suedine), sem meia e em ambiente arejado.",
      sono: "Body de manga curta leve ou só fralda se o quarto estiver bem quente, sem cobertores soltos.",
      alerta: "Atenção ao calor: suor na nuca, pele avermelhada e inquietação pedem retirar camada e oferecer mais peito/leite."
    };
  }
  if (tempC >= 24) {
    return {
      faixa: "24 °C a 28 °C (quente/ameno)",
      dia: "Body de manga curta + shorts ou macacão curto leve de algodão (meia fina se o piso estiver frio perto de 24 °C).",
      sono: "Body de manga curta + calça/mijão fino ou macacão leve, sem manta.",
      alerta: "Evite agasalhar demais: confira a nuca, o peito ou a barriga antes de somar peças."
    };
  }
  if (tempC >= 20) {
    return {
      faixa: "20 °C a 23 °C (ameno/confortável)",
      dia: "Body de manga longa + calça/mijão ou macacão de algodão + meia (casaquinho fino se ventar ou anoitecer perto de 20 °C).",
      sono: "Pijama de algodão de manga longa (ou body + mijão) — se usar saco de dormir vestível, prefira um leve.",
      alerta: "Mãos e pés frios sozinhos são normais; toque sempre a nuca, o peito ou a barriga (devem estar morninhos e secos)."
    };
  }
  if (tempC >= 16) {
    return {
      faixa: "16 °C a 19 °C (frio moderado)",
      dia: "Body de manga longa + macacão ou conjunto (moletom/malha grossa) + casaco leve + meia (gorro apenas ao sair se houver vento).",
      sono: "Pijama mais encorpado ou body + macacão com pés / saco de dormir vestível (sem cobertores soltos nem touca dentro de casa).",
      alerta: "Regra geral: 1 camada a mais que o adulto. Fique atenta a tremor, palidez, apatia ou choro intenso (sinais de frio) ou suor na nuca (calor)."
    };
  }
  if (tempC >= 12) {
    return {
      faixa: "12 °C a 15 °C (frio)",
      dia: "Body térmico + macacão + casaco ou jaqueta + meia + gorro ao sair ao ar livre (plush, fleece ou lã).",
      sono: "Pijama térmico/grosso com pés + saco de dormir de inverno, mantendo braços e cabeça descobertos.",
      alerta: "Retire o gorro ao entrar em ambiente interno ou na hora de dormir para evitar superaquecimento."
    };
  }
  return {
    faixa: "Abaixo de 12 °C (frio intenso)",
    dia: "Body térmico + macacão fechado + jaqueta acolchoada + meia + gorro + luva ao sair ao ar livre; manta no carrinho.",
    sono: "Pijama térmico com pés + saco de dormir de inverno em quarto protegido de correntes de ar (sem cobertores soltos).",
    alerta: "Procure atendimento se o tronco continuar frio mesmo agasalhado em local aquecido, ou se houver moleza, recusa em mamar ou respiração difícil."
  };
}

// ---------------------------------------------------------
// 6. CENTRAL DE CUIDADOS E BLOQUEIO DE ALERTAS NA MADRUGADA
// ---------------------------------------------------------
const gerarNotifOriginal = window.gerarNotificacoesDoDia;

function renderizarCentralCuidados(registrosHoje, pendentesVit, vacinasProx, guiaClima, tempDetectada, sugTummy, sugDia) {
  const host = document.getElementById("pagina-rotina") || document.querySelector(".main");
  if (!host) return;

  let painel = document.getElementById("painelCentralCuidados");
  if (!painel) {
    painel = document.createElement("div");
    painel.id = "painelCentralCuidados";
    painel.className = "central-cuidados-box";
    const topo = host.querySelector("#painelPrevisao") || host.firstChild;
    host.insertBefore(painel, topo ? topo.nextSibling : null);
  }

  const horaAtual = new Date().getHours();
  if (horaAtual < HORA_INICIO_ALERTAS) {
    painel.style.display = "none";
    return;
  }

  const blocos = [];

  if (pendentesVit.length > 0) {
    const cfgVit = lerCfgVitamina();
    const minAgora = new Date().getHours() * 60 + new Date().getMinutes();
    const [vh, vm] = cfgVit.horaInicio.split(":").map(Number);
    const minInicio = (vh || 9) * 60 + (vm || 0);
    if (minAgora >= minInicio) {
      blocos.push(`
        <div class="cuidado-card alerta">
          <strong>Lembrete de vitamina (repete a cada ${cfgVit.intervaloMin} min)</strong>
          <p>Pendente hoje: ${pendentesVit.map(escaparHtmlSeguro).join(", ")}.</p>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
            ${pendentesVit.map(v => `<button type="button" class="btn-hoje" onclick="marcarVitaminaComoDadaRapido('${escaparHtmlSeguro(v)}')">Marcar "${escaparHtmlSeguro(v)}" como dado</button>`).join("")}
          </div>
        </div>
      `);
    }
  }

  if (sugTummy) {
    blocos.push(`
      <div class="cuidado-card">
        <strong>Tummy time na janela acordada</strong>
        <p><strong>Meta da fase:</strong> ${sugTummy.meta}<br>${sugTummy.dica}</p>
      </div>
    `);
  }

  if (sugDia) {
    blocos.push(`
      <details class="cuidado-card">
        <summary><strong>Dica do dia: ${sugDia.titulo}</strong></summary>
        <p>${sugDia.desc}</p>
      </details>
    `);
  }

  for (const v of vacinasProx) {
    const prazoTxt = v.faltamDias === 0
      ? "chega hoje"
      : (v.faltamDias > 0 ? `em ${v.faltamDias} dia(s)` : `prevista há ${Math.abs(v.faltamDias)} dia(s)`);
    blocos.push(`
      <details class="cuidado-card vacina">
        <summary><strong>Preparo: ${v.titulo} (${prazoTxt})</strong></summary>
        <p><strong>Vacinas:</strong> ${v.vacinas}</p>
        <p><strong>Por que importa:</strong> ${v.importancia}</p>
        <p><strong>Antes:</strong> ${v.antes}</p>
        <p><strong>Depois e conforto:</strong> ${v.depois}</p>
      </details>
    `);
  }

  if (guiaClima) {
    blocos.push(`
      <details class="cuidado-card clima">
        <summary><strong>Roupa recomendada agora (${tempDetectada !== null ? `${tempDetectada.toFixed(0)} °C • ` : ""}${guiaClima.faixa})</strong></summary>
        <p><strong>De dia:</strong> ${guiaClima.dia}</p>
        <p><strong>Para dormir:</strong> ${guiaClima.sono}</p>
        <p><strong>Sinais e atenção:</strong> ${guiaClima.alerta} Procure atendimento se houver febre, tronco frio mesmo agasalhado, sonolência excessiva, recusa em mamar ou respiração difícil.</p>
      </details>
    `);
  }

  if (blocos.length === 0) {
    painel.style.display = "none";
  } else {
    painel.style.display = "flex";
    painel.innerHTML = blocos.join("");
  }
}

window.gerarNotificacoesDoDia = function (registrosHoje) {
  const agora = new Date();
  const horaAtual = agora.getHours();
  const hojeStr = dataLocal(agora);

  // Sem alertas rotineiros logo após a meia-noite (00:00 até 06:59)
  if (horaAtual < HORA_INICIO_ALERTAS) {
    renderizarCentralCuidados(registrosHoje, [], [], null, null, null, null);
    return [];
  }

  let base = typeof gerarNotifOriginal === "function" ? gerarNotifOriginal(registrosHoje) : [];
  // Troca avisos curtos antigos pelas versões mais completas
  base = base.filter(n =>
    !String(n.id || "").startsWith("vit-") &&
    !String(n.id || "").startsWith("lembrete-tummy-") &&
    !String(n.id || "").startsWith("atividade-")
  );

  // Lembrete insistente da vitamina
  const cfgVit = lerCfgVitamina();
  const pendentesVit = (remedios || []).filter(nome =>
    !registrosHoje.some(r => r.evento === "Vitamina / Remédio" && r.remedioNome === nome)
  );
  const [vh, vm] = (cfgVit.horaInicio || "09:00").split(":").map(Number);
  const minAgora = horaAtual * 60 + agora.getMinutes();
  const minInicio = (vh || 9) * 60 + (vm || 0);
  if (pendentesVit.length > 0 && minAgora >= minInicio) {
    const ciclo = Math.floor((minAgora - minInicio) / Math.max(15, Number(cfgVit.intervaloMin || 60)));
    base.unshift({
      id: `vit-insistente-${hojeStr}-c${ciclo}-${pendentesVit.join("-")}`,
      tipo: "alerta",
      tag: `VITAMINA • LEMBRETE ${ciclo + 1}`,
      icone: "capsula",
      titulo: `Ainda falta registrar: ${pendentesVit.join(", ")}`,
      texto: `Este aviso se repete a cada ${cfgVit.intervaloMin} min até você marcar como dado no card de cuidados ou na rotina.`,
      acaoLabel: "Ir para Rotina",
      acaoPagina: "rotina"
    });
  }

  // Tummy time inteligente: respeita o padrão acordado real e evita logo após mamar
  const ordenados = [...registrosHoje].sort((a, b) => (a.timestamp || a.id) - (b.timestamp || b.id));
  const ultimoSono = [...ordenados].reverse().find(r => ehEventoDormir(r.evento) || ehEventoDespertar(r.evento));
  const dormindoAgora = Boolean(ultimoSono && ehEventoDormir(ultimoSono.evento));
  const ultimaMamada = [...ordenados].reverse().find(r => r.evento === "Mamou");
  const minDesdeMamada = ultimaMamada ? (Date.now() - (ultimaMamada.timestamp || ultimaMamada.id)) / 60000 : 999;
  const mapaAcordado = obterHorasHabitualmenteAcordado();
  const horaHabitualmenteAcordada = !mapaAcordado || ((mapaAcordado[horaAtual]?.acordado || 0) >= (mapaAcordado[horaAtual]?.dormindo || 0));

  let sugTummy = null;
  if (!dormindoAgora && horaAtual >= 8 && horaAtual <= 19 && horaHabitualmenteAcordada && minDesdeMamada >= 20) {
    const idadeObj = calcularIdadeMesesDias(perfilBebe.nascimento, hojeStr);
    const idadeMeses = idadeObj ? idadeObj.meses : 2;
    sugTummy = obterOrientacaoTummyPorIdade(idadeMeses);
    base.push({
      id: `tummy-rico-${hojeStr}-${Math.floor(horaAtual / 3)}`,
      tipo: "sugestao",
      tag: "TUMMY TIME NA JANELA ACORDADA",
      icone: "estrela",
      titulo: "Bom momento para uma sessão de tummy time",
      texto: `${sugTummy.meta} ${sugTummy.dica}`
    });
  }

  // Sugestão prática variada do dia
  const diaDoAno = Math.floor((agora - new Date(agora.getFullYear(), 0, 0)) / 86400000);
  const sugDia = SUGESTOES_ATIVIDADES_RICAS[diaDoAno % SUGESTOES_ATIVIDADES_RICAS.length];
  base.push({
    id: `atividade-rica-${hojeStr}`,
    tipo: "sugestao",
    tag: "DICA PRÁTICA DE HOJE",
    icone: "estrela",
    titulo: sugDia.titulo,
    texto: sugDia.desc
  });

  // Preparo antecipado para vacinas
  const vacinasProx = obterProximasVacinasGuia();
  for (const v of vacinasProx) {
    base.push({
      id: `vac-prep-${hojeStr}-${v.chave}`,
      tipo: "alerta",
      tag: v.faltamDias <= 3 ? "VACINA CHEGANDO" : "PREPARO DE VACINA",
      icone: "alerta",
      titulo: `${v.titulo} (${v.faltamDias >= 0 ? `em ${v.faltamDias} dia(s)` : "pendente"})`,
      texto: `${v.vacinas}. ${v.antes} Pós-vacina: ${v.depois}`
    });
  }

  // Clima e roupas peça a peça + sinais de atenção
  const tempDetectada = detectarTemperaturaAtual();
  const guiaClima = tempDetectada !== null ? obterGuiaRoupasPorTemperatura(tempDetectada) : null;
  if (guiaClima) {
    base.push({
      id: `clima-roupa-${hojeStr}-${Math.round(tempDetectada)}`,
      tipo: "sugestao",
      tag: `CLIMA • ${tempDetectada.toFixed(0)} °C`,
      icone: "sol",
      titulo: `Roupa sugerida: ${guiaClima.faixa}`,
      texto: `Dia: ${guiaClima.dia} Dormir: ${guiaClima.sono} ${guiaClima.alerta}`
    });
  }

  renderizarCentralCuidados(registrosHoje, pendentesVit, vacinasProx, guiaClima, tempDetectada, sugTummy, sugDia);
  return base;
};

// Reavalia lembrete insistente da vitamina e modo silêncio a cada 5 min
setInterval(() => {
  if (typeof atualizarTela === "function") atualizarTela();
}, 300000);

// Inicialização + tenta sincronizar fila pendente se abriu o app já com internet
injetarCardConfigVitamina();
atualizarSnapshotLocal();
atualizarBadgeOffline();
if (navigator.onLine) {
  setTimeout(sincronizarFilaOfflineESeguir, 4000);
}

// ---------------------------------------------------------
// BOTÃO DE TROCAR CATEGORIA DO CRONÔMETRO (MAMADA <-> SONECA)
// ---------------------------------------------------------
(function () {
  window.trocarCategoriaCronometro = function (novoTipo) {
    if (typeof cronoAtual === "undefined" || !cronoAtual || cronoAtual.tipo === novoTipo) return;

    const obsAtualEl = document.getElementById("inputObsCrono");
    if (obsAtualEl) cronoAtual.obs = obsAtualEl.value.trim();

    const inicioOriginal = cronoAtual.inicio;
    const inicioDate = new Date(inicioOriginal);

    if (cronoAtual.tipo === "Soneca" && novoTipo === "Mamou") {
      if (cronoAtual.dormiuId && Array.isArray(registros)) {
        registros = registros.filter(r => r.id !== cronoAtual.dormiuId);
      }
      cronoAtual.dormiuId = null;
      cronoAtual.localSono = "";
      cronoAtual.tipo = "Mamou";
      cronoAtual.mama = cronoAtual.mama || "";
      cronoAtual.ml = cronoAtual.ml || "";
    } else if (cronoAtual.tipo === "Mamou" && novoTipo === "Soneca") {
      const dormiuId = Date.now() + Math.floor(Math.random() * 999);
      const tipoSonoLabel = typeof ehHorarioNoturno === "function" && ehHorarioNoturno(inicioDate)
        ? "Sono noturno"
        : "Soneca";
      cronoAtual.tipo = "Soneca";
      cronoAtual.mama = "";
      cronoAtual.ml = "";
      cronoAtual.dormiuId = dormiuId;
      cronoAtual.localSono = cronoAtual.localSono || "";

      if (typeof registrar === "function") {
        registrar("Dormiu", {
          idCustom: dormiuId,
          dataCustom: inicioDate,
          tipoSonoCustom: tipoSonoLabel,
          localSonoCustom: cronoAtual.localSono,
          obsCustom: cronoAtual.localSono ? `${tipoSonoLabel} • ${cronoAtual.localSono}` : tipoSonoLabel
        });
      }
    }

    if (typeof ultimoEstadoCronoRenderizado !== "undefined") {
      ultimoEstadoCronoRenderizado = null;
    }
    if (typeof salvar === "function") salvar();
    if (typeof atualizarCronometroVisual === "function") atualizarCronometroVisual();
    garantirBotaoTrocarCrono();
    if (typeof atualizarTela === "function") atualizarTela();
  };

  function garantirBotaoTrocarCrono() {
    if (typeof cronoAtual === "undefined" || !cronoAtual) return;

    const boxExtra = document.getElementById("cronoMamaContainer");
    const boxAtivo = document.getElementById("cronometroAtivo");
    const container = boxExtra || boxAtivo;
    if (!container) return;

    const destino = cronoAtual.tipo === "Mamou" ? "Soneca" : "Mamou";
    const rotulo = cronoAtual.tipo === "Mamou" ? "Trocar para Soneca" : "Trocar para Mamada";

    // Evita criar botão duplicado se o app.js já tiver inserido um
    const btnExistente = container.querySelector(".btn-trocar-crono");
    if (btnExistente) {
      if (btnExistente.id === "btnTrocarCategoriaAuto" && btnExistente.dataset.destino !== destino) {
        btnExistente.dataset.destino = destino;
        btnExistente.textContent = rotulo;
      }
      return;
    }

    container.style.flexWrap = "wrap";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnTrocarCategoriaAuto";
    btn.className = "btn-trocar-crono";
    btn.dataset.destino = destino;
    btn.textContent = rotulo;
    btn.style.cssText = "width:100%; margin-top:6px; padding:8px 12px; border-radius:999px; border:1.5px dashed var(--azul-sereno, #637B8B); background:var(--azul-suave, rgba(99,123,139,0.12)); color:var(--azul-sereno, #637B8B); font-size:12.5px; font-weight:700; cursor:pointer;";
    btn.addEventListener("click", () => {
      window.trocarCategoriaCronometro(btn.dataset.destino);
    });

    container.appendChild(btn);
  }

  window.garantirBotaoTrocarCrono = garantirBotaoTrocarCrono;

  if (typeof window.atualizarCronometroVisual === "function") {
    const atualizarCronoOriginal = window.atualizarCronometroVisual;
    window.atualizarCronometroVisual = function () {
      atualizarCronoOriginal();
      garantirBotaoTrocarCrono();
    };
  }

  // Garante o botão mesmo se o cronômetro já estava rodando ao abrir o app
  setInterval(garantirBotaoTrocarCrono, 800);
  garantirBotaoTrocarCrono();
})();