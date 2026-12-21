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

// ---------------------------------------------------------
// AGENDA AVANÇADA: DEMAIS / OUTRO, REPETIÇÃO POR DIAS/HORAS
// E CONTROLE INDIVIDUAL DE CADA DOSE / LEMBRETE
// ---------------------------------------------------------
(function () {
  const RE_DOSE = /\[DOSE:([a-z0-9]+):(\d+)\/(\d+):([^:\]]+):(\d+)d(:ROT)?\]/i;
  const RE_DADO = /\[DADO:(\d{2}:\d{2})(?::(\d+))?\]/i;
  const MAX_DOSES_POR_SERIE = 120;
  let renderizandoExtraAgenda = false;

  function esc(txt) {
    return typeof escaparHtmlSeguro === "function"
      ? escaparHtmlSeguro(txt)
      : String(txt || "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
  }

  function hojeDataStr() {
    return typeof dataLocal === "function" ? dataLocal(new Date()) : new Date().toISOString().slice(0, 10);
  }

  function horaAtualStr() {
    return typeof formatarHora === "function" ? formatarHora(new Date()) : new Date().toTimeString().slice(0, 5);
  }

  function parseData(str) {
    if (typeof parseDataLocal === "function") return parseDataLocal(str);
    const [a, m, d] = String(str || hojeDataStr()).split("-").map(Number);
    return new Date(a, (m || 1) - 1, d || 1, 0, 0, 0, 0);
  }

  function formatarDataCurtaBR(dataStr) {
    const p = String(dataStr || "").split("-");
    return p.length === 3 ? `${p[2]}/${p[1]}` : dataStr;
  }

  function injetarEstilosAgendaDoses() {
    if (document.getElementById("bf-estilos-agenda-doses")) return;
    const style = document.createElement("style");
    style.id = "bf-estilos-agenda-doses";
    style.textContent = `
      .bf-agenda-box {
        background: var(--card-bg, #FFFFFF);
        border: 1px solid var(--borda-sutil, #C8BCAA);
        border-radius: 16px;
        padding: 14px;
        margin: 12px 0;
        color: var(--texto, #2C3A47);
      }
      .bf-agenda-box summary {
        cursor: pointer;
        font-weight: 700;
        font-size: 14px;
        list-style: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .bf-agenda-box summary::-webkit-details-marker { display: none; }
      .bf-form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin-top: 12px;
      }
      .bf-form-grid .bf-full { grid-column: 1 / -1; }
      @media (max-width: 560px) {
        .bf-form-grid { grid-template-columns: 1fr; }
      }
      .bf-campo {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 12px;
        font-weight: 600;
      }
      .bf-campo input,
      .bf-campo select {
        padding: 9px 10px;
        border-radius: 10px;
        border: 1px solid var(--borda-sutil, #C8BCAA);
        background: var(--bg, #F5F1E8);
        color: var(--texto, #2C3A47);
        font-size: 13.5px;
        font-family: inherit;
      }
      .bf-check-linha {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .bf-preview-box {
        background: var(--azul-suave, rgba(99, 123, 139, 0.12));
        color: var(--azul-sereno, #637B8B);
        border-radius: 10px;
        padding: 9px 11px;
        font-size: 12.5px;
        font-weight: 600;
        line-height: 1.4;
      }
      .bf-dose-lista {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 8px;
      }
      .bf-dose-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        padding: 9px 11px;
        border-radius: 12px;
        border: 1px solid var(--borda-sutil, #C8BCAA);
        border-left: 4px solid var(--azul-sereno, #637B8B);
        background: var(--bg, #F5F1E8);
        font-size: 12.5px;
      }
      .bf-dose-item.atrasada {
        border-left-color: #C0392B;
        background: rgba(192, 57, 43, 0.08);
      }
      .bf-dose-item.proxima {
        border-left-color: #D48A29;
        background: rgba(212, 138, 41, 0.1);
      }
      .bf-dose-item.feita {
        border-left-color: #2E8B57;
        opacity: 0.78;
      }
      .bf-dose-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 150px;
        flex: 1;
      }
      .bf-dose-info small { color: var(--cinza, #667); font-size: 11.5px; }
      .bf-btn-mini {
        border: 1px solid var(--azul-sereno, #637B8B);
        background: var(--azul-sereno, #637B8B);
        color: #FFFFFF;
        padding: 6px 11px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
      }
      .bf-btn-mini.sec {
        background: transparent;
        color: var(--texto, #2C3A47);
        border-color: var(--borda-sutil, #C8BCAA);
      }
      .bf-btn-mini.perigo {
        background: transparent;
        color: #C0392B;
        border-color: #C0392B;
      }
      .bf-serie-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid var(--borda-sutil, #C8BCAA);
        background: var(--bg, #F5F1E8);
        font-size: 12.5px;
      }
      .bf-extra-inline {
        display: none;
        flex-direction: column;
        gap: 6px;
        margin-top: 6px;
        padding: 8px 10px;
        border-radius: 10px;
        background: var(--azul-suave, rgba(99, 123, 139, 0.1));
        border: 1px dashed var(--azul-sereno, #637B8B);
      }
      .bf-extra-inline.visivel { display: flex; }
      .bf-feedback-ok {
        font-size: 12.5px;
        font-weight: 700;
        color: #2E8B57;
        margin-top: 6px;
      }
    `;
    document.head.appendChild(style);
  }

  function parseInfoDose(ev) {
    const obs = String(ev?.obs || "");
    const m = obs.match(RE_DOSE);
    if (!m) return null;
    const md = obs.match(RE_DADO);
    return {
      grupoId: m[1],
      num: Number(m[2]),
      total: Number(m[3]),
      freq: m[4],
      dias: Number(m[5]),
      logRotina: Boolean(m[6]),
      dadoHora: md ? md[1] : null,
      rotinaId: md && md[2] ? Number(md[2]) : 0
    };
  }

  function limparTagsDoseObs(obs) {
    return String(obs || "")
      .replace(/\s*•?\s*\[DOSE:[^\]]+\]/gi, "")
      .replace(/\s*•?\s*\[DADO:[^\]]+\]/gi, "")
      .replace(/^\s*•\s*|\s*•\s*$/g, "")
      .trim();
  }

  function labelQuem(quem) {
    if (quem === "bebe") return "Bebê";
    if (quem === "mae") return "Mamãe";
    if (quem === "demais") return "Demais";
    if (quem === "outro") return "Outro";
    return quem || "Bebê";
  }

  function gerarListaDoses(dataInicioStr, horaInicioStr, qtdDias, intervaloHoras) {
    const dias = Math.max(1, Math.min(60, Number(qtdDias) || 1));
    const intervalo = Math.max(0, Number(intervaloHoras) || 0);
    const [hh, mm] = String(horaInicioStr || "08:00").split(":").map(Number);
    const inicio = parseData(dataInicioStr);
    inicio.setHours(Number.isFinite(hh) ? hh : 8, Number.isFinite(mm) ? mm : 0, 0, 0);

    const doses = [];
    if (intervalo <= 0) {
      for (let i = 0; i < dias && doses.length < MAX_DOSES_POR_SERIE; i++) {
        const dt = new Date(inicio);
        dt.setDate(dt.getDate() + i);
        doses.push(dt);
      }
    } else {
      const limiteMs = inicio.getTime() + dias * 24 * 3600000;
      let ts = inicio.getTime();
      while (ts < limiteMs && doses.length < MAX_DOSES_POR_SERIE) {
        doses.push(new Date(ts));
        ts += intervalo * 3600000;
      }
    }
    return doses;
  }

  function textoPreviewSerie(dataInicioStr, horaInicioStr, modoRep, qtdDias, intervaloHoras) {
    if (modoRep === "unico") return "Será criado 1 evento único na agenda.";
    if (modoRep === "semanal" || modoRep === "mensal" || modoRep === "anual") {
      return "Evento recorrente adicionado no formato padrão da agenda.";
    }
    const interval = modoRep === "intervalo-horas" ? Number(intervaloHoras || 8) : 0;
    const lista = gerarListaDoses(dataInicioStr, horaInicioStr, qtdDias, interval);
    if (lista.length === 0) return "Informe data, hora e dias válidos.";
    const first = lista[0];
    const last = lista[lista.length - 1];
    const fStr = `${formatarDataCurtaBR(dataLocal(first))} às ${formatarHora(first)}`;
    const lStr = `${formatarDataCurtaBR(dataLocal(last))} às ${formatarHora(last)}`;
    const avisoLim = lista.length >= MAX_DOSES_POR_SERIE ? " (limite de 120 por vez)" : "";
    const freqTxt = interval > 0 ? `de ${interval} em ${interval}h` : "1x por dia";
    return `Serão criados ${lista.length} lembretes individuais (${freqTxt} por ${qtdDias} dia(s))${avisoLim}: início em ${fStr} e último em ${lStr}.`;
  }

  function criarEventosAgendaCustom({ quem, nomeOutro, titulo, dataInicio, horaInicio, repeticao, qtdDias, intervaloHoras, obs, logRotina }) {
    if (typeof compromissos === "undefined" || !Array.isArray(compromissos)) {
      alert("Aguarde o aplicativo terminar de carregar a agenda.");
      return null;
    }
    const tit = String(titulo || "").trim();
    if (!tit || !dataInicio) {
      alert("Preencha pelo menos o título e a data.");
      return null;
    }

    const quemFinal = quem || "bebe";
    const outroTrim = String(nomeOutro || "").trim();
    const prefixoQuem =
      quemFinal === "outro" && outroTrim
        ? `Para: ${outroTrim}`
        : quemFinal === "demais"
        ? "Para: Demais"
        : quemFinal === "outro"
        ? "Para: Outro"
        : "";

    const obsBasePartes = [];
    if (prefixoQuem) obsBasePartes.push(prefixoQuem);
    if (obs && String(obs).trim()) obsBasePartes.push(String(obs).trim());
    const obsBase = obsBasePartes.join(" • ");

    const ehSerie = repeticao === "por-dias" || repeticao === "intervalo-horas";
    if (!ehSerie) {
      const novo = {
        id: `ag-${Date.now().toString(36)}-${Math.floor(Math.random() * 999)}`,
        quem: quemFinal,
        data: dataInicio,
        hora: horaInicio || "",
        repeticao: repeticao || "unico",
        titulo: tit,
        obs: obsBase
      };
      compromissos.push(novo);
      if (typeof salvar === "function") salvar();
      if (typeof atualizarTela === "function") atualizarTela();
      return { qtd: 1, resumo: `Evento "${tit}" adicionado!` };
    }

    const interval = repeticao === "intervalo-horas" ? Math.max(1, Number(intervaloHoras) || 8) : 0;
    const dias = Math.max(1, Math.min(60, Number(qtdDias) || 1));
    const datasDoses = gerarListaDoses(dataInicio, horaInicio || "08:00", dias, interval);
    const grupoId = `s${Date.now().toString(36)}`;
    const total = datasDoses.length;
    const freqTag = interval > 0 ? `${interval}h` : "1x";
    const rotTag = logRotina ? ":ROT" : "";

    datasDoses.forEach((dt, idx) => {
      const num = idx + 1;
      const tagDose = `[DOSE:${grupoId}:${num}/${total}:${freqTag}:${dias}d${rotTag}]`;
      const obsFinal = [obsBase, tagDose].filter(Boolean).join(" • ");
      compromissos.push({
        id: `dose-${grupoId}-${String(num).padStart(3, "0")}`,
        quem: quemFinal,
        data: dataLocal(dt),
        hora: formatarHora(dt),
        repeticao: "unico",
        titulo: tit,
        obs: obsFinal
      });
    });

    if (typeof salvar === "function") salvar();
    if (typeof atualizarTela === "function") atualizarTela();
    return { qtd: total, resumo: `${total} lembrete(s) de "${tit}" criados na agenda!` };
  }

  window.marcarDoseAgendaComoDada = function (doseId) {
    if (typeof compromissos === "undefined") return;
    const ev = compromissos.find(c => String(c.id) === String(doseId));
    if (!ev) return;
    const info = parseInfoDose(ev);
    if (!info || info.dadoHora) return;

    let rotinaId = 0;
    if (info.logRotina && typeof registrar === "function") {
      rotinaId = Date.now() + Math.floor(Math.random() * 999);
      const nota = limparTagsDoseObs(ev.obs);
      registrar("Vitamina / Remédio", {
        idCustom: rotinaId,
        dataCustom: new Date(),
        remedioNomeCustom: `${ev.titulo} (${ev.hora || "dose"})`,
        obsCustom: `${ev.titulo} • Dose ${info.num}/${info.total} (prevista ${ev.hora})${nota ? ` • ${nota}` : ""}`
      });
    }

    const horaDada = horaAtualStr();
    ev.obs = `${String(ev.obs || "").trim()} • [DADO:${horaDada}:${rotinaId}]`.replace(/^\s*•\s*/, "");
    if (typeof salvar === "function") salvar();
    if (typeof atualizarTela === "function") atualizarTela();
  };

  window.desfazerDoseAgenda = function (doseId) {
    if (typeof compromissos === "undefined") return;
    const ev = compromissos.find(c => String(c.id) === String(doseId));
    if (!ev) return;
    const info = parseInfoDose(ev);
    if (!info || !info.dadoHora) return;

    if (info.rotinaId > 0 && typeof registros !== "undefined" && Array.isArray(registros)) {
      registros = registros.filter(r => Number(r.id) !== info.rotinaId);
    }
    ev.obs = String(ev.obs || "").replace(/\s*•?\s*\[DADO:[^\]]+\]/gi, "").trim();
    if (typeof salvar === "function") salvar();
    if (typeof atualizarTela === "function") atualizarTela();
  };

  window.removerSerieAgenda = function (grupoId) {
    if (typeof compromissos === "undefined") return;
    if (!confirm("Remover TODOS os horários/doses desta série da agenda?")) return;
    compromissos = compromissos.filter(c => parseInfoDose(c)?.grupoId !== grupoId);
    if (typeof salvar === "function") salvar();
    if (typeof atualizarTela === "function") atualizarTela();
  };

  function obterDosesDoDia(dataStr) {
    if (typeof compromissos === "undefined" || !Array.isArray(compromissos)) return [];
    return compromissos
      .filter(c => c.data === dataStr && parseInfoDose(c))
      .map(c => ({ ev: c, info: parseInfoDose(c) }))
      .sort((a, b) => String(a.ev.hora || "").localeCompare(String(b.ev.hora || "")));
  }

  function obterSeriesAtivas() {
    if (typeof compromissos === "undefined" || !Array.isArray(compromissos)) return [];
    const mapa = new Map();
    for (const c of compromissos) {
      const info = parseInfoDose(c);
      if (!info) continue;
      if (!mapa.has(info.grupoId)) {
        mapa.set(info.grupoId, {
          grupoId: info.grupoId,
          titulo: c.titulo,
          quem: c.quem,
          freq: info.freq,
          dias: info.dias,
          total: info.total,
          feitas: 0,
          dataIni: c.data,
          dataFim: c.data
        });
      }
      const s = mapa.get(info.grupoId);
      if (info.dadoHora) s.feitas++;
      if (c.data < s.dataIni) s.dataIni = c.data;
      if (c.data > s.dataFim) s.dataFim = c.data;
    }
    return [...mapa.values()].sort((a, b) => b.dataFim.localeCompare(a.dataFim));
  }

  function statusDoseAgora(ev, info) {
    if (info.dadoHora) return "feita";
    const agora = new Date();
    if (ev.data !== dataLocal(agora)) return "futura";
    const [hh, mm] = String(ev.hora || "00:00").split(":").map(Number);
    const diffMin = (hh * 60 + mm) - (agora.getHours() * 60 + agora.getMinutes());
    if (diffMin < -10) return "atrasada";
    if (diffMin <= 30) return "proxima";
    return "futura";
  }

  function renderizarItensDoseHtml(itens) {
    return itens.map(({ ev, info }) => {
      const st = statusDoseAgora(ev, info);
      const nota = limparTagsDoseObs(ev.obs);
      const badgeStatus =
        st === "feita"
          ? `Dado às ${info.dadoHora}`
          : st === "atrasada"
          ? "Atrasada — pendente"
          : st === "proxima"
          ? "Hora chegando / agora"
          : `Prevista (${labelQuem(ev.quem)})`;
      const botaoHtml =
        st === "feita"
          ? `<button type="button" class="bf-btn-mini sec" data-bf-desfazer="${esc(ev.id)}">Desfazer</button>`
          : `<button type="button" class="bf-btn-mini" data-bf-dar="${esc(ev.id)}">Marcar dado</button>`;
      return `
        <div class="bf-dose-item ${st}">
          <div class="bf-dose-info">
            <strong>${esc(ev.hora || "--:--")} • ${esc(ev.titulo)} (${info.num}/${info.total})</strong>
            <small>${esc(badgeStatus)}${nota ? ` • ${esc(nota)}` : ""}</small>
          </div>
          ${botaoHtml}
        </div>
      `;
    }).join("");
  }

  function conectarBotoesDose(container) {
    if (!container) return;
    container.querySelectorAll("[data-bf-dar]").forEach(btn => {
      btn.addEventListener("click", () => window.marcarDoseAgendaComoDada(btn.dataset.bfDar));
    });
    container.querySelectorAll("[data-bf-desfazer]").forEach(btn => {
      btn.addEventListener("click", () => window.desfazerDoseAgenda(btn.dataset.bfDesfazer));
    });
    container.querySelectorAll("[data-bf-remover-serie]").forEach(btn => {
      btn.addEventListener("click", () => window.removerSerieAgenda(btn.dataset.bfRemoverSerie));
    });
  }

  // Cartão de doses do dia dentro da aba ROTINA (funciona mesmo de madrugada para remédios!)
  function renderizarPainelDosesRotina(hojeStr) {
    const host = document.getElementById("pagina-rotina") || document.querySelector(".main");
    if (!host) return;
    const itens = obterDosesDoDia(hojeStr);

    let painel = document.getElementById("painelDosesHoje");
    if (!painel) {
      painel = document.createElement("div");
      painel.id = "painelDosesHoje";
      painel.className = "bf-agenda-box";
      const ref = document.getElementById("painelCentralCuidados") || host.querySelector("#painelPrevisao");
      if (ref && ref.parentNode === host) {
        host.insertBefore(painel, ref.nextSibling);
      } else {
        host.prepend(painel);
      }
    }

    if (itens.length === 0) {
      painel.style.display = "none";
      return;
    }

    const feitas = itens.filter(i => i.info.dadoHora).length;
    painel.style.display = "block";
    painel.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <span class="etiqueta" style="margin:0;">DOSES E LEMBRETES DE HOJE</span>
        <small style="font-weight:700; color:var(--azul-sereno);">${feitas}/${itens.length} concluída(s)</small>
      </div>
      <div class="bf-dose-lista">${renderizarItensDoseHtml(itens)}</div>
    `;
    conectarBotoesDose(painel);
  }

  function acharPaginaAgenda() {
    return document.getElementById("pagina-agenda") || document.querySelector('[id^="pagina-"][id*="agenda"]');
  }

  // Cartão independente dentro da AGENDA (garante funcionamento mesmo se o form antigo mudar)
  function renderizarPainelAgendaSeries() {
    const pagAgenda = acharPaginaAgenda();
    if (!pagAgenda) return;

    let wrap = document.getElementById("bfPainelAgendaDosesWrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "bfPainelAgendaDosesWrap";
      pagAgenda.prepend(wrap);

      const det = document.createElement("details");
      det.id = "bfCardAgendaDoses";
      det.className = "bf-agenda-box";
      det.innerHTML = `
        <summary>
          <span>+ Evento com repetição por dias / de X em X horas (remédios, Demais, Outro)</span>
          <span style="color:var(--azul-sereno);">Abrir ▾</span>
        </summary>
        <div class="bf-form-grid">
          <label class="bf-campo">
            Para quem é:
            <select id="bfQuem">
              <option value="bebe">Bebê</option>
              <option value="mae">Mamãe</option>
              <option value="demais">Demais (família / geral)</option>
              <option value="outro">Outro (anotar quem é)</option>
            </select>
          </label>
          <label class="bf-campo" id="bfQuemOutroWrap" style="display:none;">
            Quem é?
            <input type="text" id="bfQuemOutro" placeholder="Ex.: Papai, Vovó...">
          </label>
          <label class="bf-campo bf-full">
            Título do evento ou remédio:
            <input type="text" id="bfTitulo" placeholder="Ex.: Antibiótico Amoxicilina">
          </label>
          <label class="bf-campo">
            Data inicial:
            <input type="date" id="bfDataIni" value="${hojeDataStr()}">
          </label>
          <label class="bf-campo">
            Horário (1ª dose / evento):
            <input type="time" id="bfHoraIni" value="${horaAtualStr()}">
          </label>
          <label class="bf-campo bf-full">
            Repetição:
            <select id="bfRep">
              <option value="intervalo-horas">Por vários dias (de X em X horas — remédio)</option>
              <option value="por-dias">Por vários dias (1 vez por dia)</option>
              <option value="unico">Apenas uma vez</option>
              <option value="semanal">Toda semana</option>
              <option value="mensal">Todo mês</option>
              <option value="anual">Todo ano</option>
            </select>
          </label>
          <label class="bf-campo" id="bfDiasWrap">
            Por quantos dias:
            <input type="number" id="bfDias" min="1" max="60" value="5">
          </label>
          <label class="bf-campo" id="bfIntervaloWrap">
            De quantas em quantas horas:
            <select id="bfIntervaloPreset">
              <option value="8">De 8 em 8 horas (3x/dia)</option>
              <option value="6">De 6 em 6 horas (4x/dia)</option>
              <option value="12">De 12 em 12 horas (2x/dia)</option>
              <option value="4">De 4 em 4 horas (6x/dia)</option>
              <option value="3">De 3 em 3 horas (8x/dia)</option>
              <option value="custom">Outro intervalo...</option>
            </select>
          </label>
          <label class="bf-campo bf-full" id="bfIntervaloCustomWrap" style="display:none;">
            Intervalo personalizado (em horas):
            <input type="number" id="bfIntervaloCustom" min="1" max="24" value="8">
          </label>
          <label class="bf-campo bf-full">
            Observação (opcional):
            <input type="text" id="bfObs" placeholder="Ex.: 5 ml após mamar">
          </label>
          <label class="bf-check-linha bf-full" id="bfLogRotinaWrap">
            <input type="checkbox" id="bfLogRotina" checked>
            <span>Ao marcar cada dose como dada, registrar também na linha do tempo da Rotina</span>
          </label>
          <div class="bf-preview-box bf-full" id="bfDosePreview"></div>
          <div class="bf-full">
            <button type="button" id="bfBtnSalvarSerie" class="btn-criar-evento" style="width:100%; justify-content:center; padding:11px;">
              Adicionar na agenda e nos lembretes
            </button>
            <div id="bfFeedbackAgenda" class="bf-feedback-ok" style="display:none;"></div>
          </div>
        </div>
      `;
      wrap.appendChild(det);

      const statusBox = document.createElement("div");
      statusBox.id = "bfSeriesStatusBox";
      wrap.appendChild(statusBox);

      const elQuem = det.querySelector("#bfQuem");
      const elQuemOutroWrap = det.querySelector("#bfQuemOutroWrap");
      const elRep = det.querySelector("#bfRep");
      const elDiasWrap = det.querySelector("#bfDiasWrap");
      const elIntWrap = det.querySelector("#bfIntervaloWrap");
      const elIntPreset = det.querySelector("#bfIntervaloPreset");
      const elIntCustWrap = det.querySelector("#bfIntervaloCustomWrap");
      const elIntCust = det.querySelector("#bfIntervaloCustom");
      const elDias = det.querySelector("#bfDias");
      const elData = det.querySelector("#bfDataIni");
      const elHora = det.querySelector("#bfHoraIni");
      const elLogWrap = det.querySelector("#bfLogRotinaWrap");
      const elPrev = det.querySelector("#bfDosePreview");

      function getIntVal() {
        return elIntPreset.value === "custom" ? Number(elIntCust.value || 8) : Number(elIntPreset.value || 8);
      }

      function atualizarCamposCard() {
        elQuemOutroWrap.style.display = elQuem.value === "outro" ? "flex" : "none";
        const ehDias = elRep.value === "por-dias" || elRep.value === "intervalo-horas";
        elDiasWrap.style.display = ehDias ? "flex" : "none";
        elIntWrap.style.display = elRep.value === "intervalo-horas" ? "flex" : "none";
        elIntCustWrap.style.display = elRep.value === "intervalo-horas" && elIntPreset.value === "custom" ? "flex" : "none";
        elLogWrap.style.display = ehDias ? "flex" : "none";
        elPrev.textContent = textoPreviewSerie(elData.value, elHora.value, elRep.value, elDias.value, getIntVal());
      }

      [elQuem, elRep, elIntPreset, elIntCust, elDias, elData, elHora].forEach(el => {
        el.addEventListener("change", atualizarCamposCard);
        el.addEventListener("input", atualizarCamposCard);
      });
      atualizarCamposCard();

      det.querySelector("#bfBtnSalvarSerie").addEventListener("click", () => {
        const res = criarEventosAgendaCustom({
          quem: elQuem.value,
          nomeOutro: det.querySelector("#bfQuemOutro").value,
          titulo: det.querySelector("#bfTitulo").value,
          dataInicio: elData.value,
          horaInicio: elHora.value,
          repeticao: elRep.value,
          qtdDias: elDias.value,
          intervaloHoras: getIntVal(),
          obs: det.querySelector("#bfObs").value,
          logRotina: det.querySelector("#bfLogRotina").checked
        });
        if (res) {
          det.querySelector("#bfTitulo").value = "";
          det.querySelector("#bfObs").value = "";
          det.querySelector("#bfQuemOutro").value = "";
          const fb = det.querySelector("#bfFeedbackAgenda");
          fb.textContent = res.resumo;
          fb.style.display = "block";
          setTimeout(() => { fb.style.display = "none"; }, 4000);
        }
      });
    }

    const statusBox = document.getElementById("bfSeriesStatusBox");
    if (!statusBox) return;
    const hojeStr = hojeDataStr();
    const dosesHoje = obterDosesDoDia(hojeStr);
    const series = obterSeriesAtivas();

    if (dosesHoje.length === 0 && series.length === 0) {
      statusBox.innerHTML = "";
      return;
    }

    let html = "";
    if (dosesHoje.length > 0) {
      const feitas = dosesHoje.filter(i => i.info.dadoHora).length;
      html += `
        <div class="bf-agenda-box">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="etiqueta" style="margin:0;">DOSES DE HOJE (INDIVIDUAIS)</span>
            <small style="font-weight:700; color:var(--azul-sereno);">${feitas}/${dosesHoje.length} dada(s)</small>
          </div>
          <div class="bf-dose-lista">${renderizarItensDoseHtml(dosesHoje)}</div>
        </div>
      `;
    }
    if (series.length > 0) {
      html += `
        <div class="bf-agenda-box">
          <span class="etiqueta">TRATAMENTOS / SÉRIES POR DIAS</span>
          <div class="bf-dose-lista">
            ${series.map(s => `
              <div class="bf-serie-item">
                <div>
                  <strong>${esc(s.titulo)}</strong> (${labelQuem(s.quem)})<br>
                  <small style="color:var(--cinza);">${esc(s.freq === "1x" ? "1x/dia" : `De ${s.freq} em ${s.freq}`)} • ${s.dias} dia(s) • ${formatarDataCurtaBR(s.dataIni)} a ${formatarDataCurtaBR(s.dataFim)} • <strong>${s.feitas}/${s.total}</strong></small>
                </div>
                <button type="button" class="bf-btn-mini perigo" data-bf-remover-serie="${esc(s.grupoId)}">Remover série</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
    statusBox.innerHTML = html;
    conectarBotoesDose(statusBox);
  }

  // Adiciona Demais / Outro e Repetição por dias / X em X horas direto nos selects do formulário antigo
  function melhorarFormularioOriginalAgenda() {
    const pagAgenda = acharPaginaAgenda();
    if (!pagAgenda) return;

    const selects = [...pagAgenda.querySelectorAll("select")].filter(s => !s.closest("#bfPainelAgendaDosesWrap"));
    const selQuem = selects.find(s => {
      const t = [...s.options].map(o => o.textContent.toLowerCase());
      return t.some(x => x.includes("beb")) && t.some(x => x.includes("mam"));
    });
    const selRep = selects.find(s => {
      const t = [...s.options].map(o => o.textContent.toLowerCase());
      const matches = ["uma vez", "seman", "mens", "mês", "ano", "anual"].filter(k => t.some(x => x.includes(k)));
      return matches.length >= 2;
    });

    if (!selQuem && !selRep) return;

    const container = (selRep || selQuem).closest("form") || (selRep || selQuem).closest(".card-config, section, div");
    if (!container || container.dataset.bfEnhanced === "1") return;
    container.dataset.bfEnhanced = "1";

    let extraQuemDiv = null;
    let extraQuemInput = null;
    if (selQuem) {
      if (![...selQuem.options].some(o => o.value === "demais")) {
        selQuem.add(new Option("Demais", "demais"));
      }
      if (![...selQuem.options].some(o => o.value === "outro")) {
        selQuem.add(new Option("Outro (anotar quem é)", "outro"));
      }
      extraQuemDiv = document.createElement("div");
      extraQuemDiv.className = "bf-extra-inline";
      extraQuemDiv.innerHTML = `<label class="bf-campo">Quem é?<input type="text" class="bf-orig-outro-nome" placeholder="Ex.: Papai, Vovó, Família..."></label>`;
      selQuem.insertAdjacentElement("afterend", extraQuemDiv);
      extraQuemInput = extraQuemDiv.querySelector("input");
      selQuem.addEventListener("change", () => {
        extraQuemDiv.classList.toggle("visivel", selQuem.value === "outro");
      });
    }

    let extraRepDiv = null;
    if (selRep) {
      if (![...selRep.options].some(o => o.value === "por-dias")) {
        selRep.add(new Option("Por vários dias (1x ao dia)", "por-dias"));
      }
      if (![...selRep.options].some(o => o.value === "intervalo-horas")) {
        selRep.add(new Option("Por vários dias (de X em X horas)", "intervalo-horas"));
      }
      extraRepDiv = document.createElement("div");
      extraRepDiv.className = "bf-extra-inline";
      extraRepDiv.innerHTML = `
        <label class="bf-campo">Por quantos dias?<input type="number" class="bf-orig-dias" min="1" max="60" value="5"></label>
        <label class="bf-campo bf-orig-int-wrap">De quantas em quantas horas?<input type="number" class="bf-orig-int" min="1" max="24" value="8"></label>
        <label class="bf-check-linha"><input type="checkbox" class="bf-orig-rot" checked><span>Registrar na Rotina ao dar cada dose</span></label>
        <div class="bf-preview-box bf-orig-prev"></div>
      `;
      selRep.insertAdjacentElement("afterend", extraRepDiv);

      const elOrigDias = extraRepDiv.querySelector(".bf-orig-dias");
      const elOrigIntWrap = extraRepDiv.querySelector(".bf-orig-int-wrap");
      const elOrigInt = extraRepDiv.querySelector(".bf-orig-int");
      const elOrigPrev = extraRepDiv.querySelector(".bf-orig-prev");

      function syncOrigRep() {
        const ehDias = selRep.value === "por-dias" || selRep.value === "intervalo-horas";
        extraRepDiv.classList.toggle("visivel", ehDias);
        elOrigIntWrap.style.display = selRep.value === "intervalo-horas" ? "flex" : "none";
        const dEl = container.querySelector('input[type="date"]');
        const hEl = container.querySelector('input[type="time"]');
        elOrigPrev.textContent = textoPreviewSerie(
          dEl?.value || hojeDataStr(),
          hEl?.value || horaAtualStr(),
          selRep.value,
          elOrigDias.value,
          elOrigInt.value
        );
      }
      selRep.addEventListener("change", syncOrigRep);
      elOrigDias.addEventListener("input", syncOrigRep);
      elOrigInt.addEventListener("input", syncOrigRep);
    }

    function tentarInterceptar(e) {
      const qVal = selQuem ? selQuem.value : "bebe";
      const rVal = selRep ? selRep.value : "unico";
      const precisaInterceptar =
        qVal === "demais" || qVal === "outro" || rVal === "por-dias" || rVal === "intervalo-horas";
      if (!precisaInterceptar) return;

      e.preventDefault();
      e.stopImmediatePropagation();

      const inputsTexto = [...container.querySelectorAll('input[type="text"], input:not([type])')].filter(
        el => !el.closest(".bf-extra-inline")
      );
      const textarea = [...container.querySelectorAll("textarea")].find(el => !el.closest(".bf-extra-inline"));
      const inputData = container.querySelector('input[type="date"]');
      const inputHora = container.querySelector('input[type="time"]');

      const res = criarEventosAgendaCustom({
        quem: qVal,
        nomeOutro: extraQuemInput ? extraQuemInput.value : "",
        titulo: inputsTexto[0]?.value || "",
        dataInicio: inputData?.value || hojeDataStr(),
        horaInicio: inputHora?.value || "",
        repeticao: rVal,
        qtdDias: extraRepDiv?.querySelector(".bf-orig-dias")?.value || 5,
        intervaloHoras: extraRepDiv?.querySelector(".bf-orig-int")?.value || 8,
        obs: textarea?.value || inputsTexto[1]?.value || "",
        logRotina: Boolean(extraRepDiv?.querySelector(".bf-orig-rot")?.checked)
      });

      if (res) {
        if (inputsTexto[0]) inputsTexto[0].value = "";
        if (inputsTexto[1]) inputsTexto[1].value = "";
        if (textarea) textarea.value = "";
        if (extraQuemInput) extraQuemInput.value = "";
        if (selRep) selRep.value = "unico";
        if (extraRepDiv) extraRepDiv.classList.remove("visivel");
        if (extraQuemDiv) extraQuemDiv.classList.remove("visivel");
        alert(res.resumo);
      }
    }

    const form = container.tagName === "FORM" ? container : (selRep || selQuem).closest("form");
    if (form) {
      form.addEventListener("submit", tentarInterceptar, true);
    } else {
      const btnSalvar = [...container.querySelectorAll("button")].find(b =>
        /criar|adicionar|salvar/i.test(b.textContent || "")
      );
      if (btnSalvar) btnSalvar.addEventListener("click", tentarInterceptar, true);
    }
  }

  // Integra lembretes individuais por dose nas notificações (inclusive na madrugada se for remédio)
  const gerarNotifAntesAgenda = window.gerarNotificacoesDoDia;
  window.gerarNotificacoesDoDia = function (registrosHoje) {
    const agora = new Date();
    const hojeStr = dataLocal(agora);
    renderizarPainelDosesRotina(hojeStr);

    const dosesHoje = obterDosesDoDia(hojeStr);
    const idsDosesHoje = new Set(dosesHoje.map(d => String(d.ev.id)));
    const idsDosesAmanha = new Set(
      (typeof compromissos !== "undefined" ? compromissos : [])
        .filter(c => parseInfoDose(c))
        .map(c => String(c.id))
    );

    let base = typeof gerarNotifAntesAgenda === "function" ? gerarNotifAntesAgenda(registrosHoje) : [];
    base = base.filter(n => {
      const idStr = String(n.id || "");
      for (const did of idsDosesAmanha) {
        if (idStr.endsWith(`-${did}`)) return false;
      }
      return true;
    });

    const alertasDoses = [];
    for (const { ev, info } of dosesHoje) {
      const st = statusDoseAgora(ev, info);
      if (st === "atrasada") {
        alertasDoses.push({
          id: `notif-dose-${ev.id}`,
          tipo: "alerta",
          tag: "DOSE PENDENTE • ATRASADA",
          icone: "capsula",
          titulo: `${ev.titulo} — dose das ${ev.hora} (${info.num}/${info.total})`,
          texto: `Ainda não marcada como dada.${limparTagsDoseObs(ev.obs) ? ` ${limparTagsDoseObs(ev.obs)}.` : ""} Toque em "Marcar dado" só nesta dose; as outras do dia seguem pendentes.`,
          acaoLabel: "Ver doses de hoje",
          acaoPagina: "rotina"
        });
      } else if (st === "proxima") {
        alertasDoses.push({
          id: `notif-dose-${ev.id}`,
          tipo: "alerta",
          tag: "HORA DA DOSE",
          icone: "capsula",
          titulo: `${ev.titulo} às ${ev.hora} (${info.num}/${info.total})`,
          texto: `Dose prevista para agora/em breve.${limparTagsDoseObs(ev.obs) ? ` ${limparTagsDoseObs(ev.obs)}.` : ""} Marque apenas este horário depois de dar.`,
          acaoLabel: "Ver doses de hoje",
          acaoPagina: "rotina"
        });
      }
    }

    // Ignora duplicados se algum item já estiver em idsDosesHoje
    return [...alertasDoses, ...base.filter(n => !idsDosesHoje.has(String(n.id || "")))];
  };

  // Re-renderiza o painel da Agenda sempre que a função original rodar
  if (typeof window.renderizarAgenda === "function") {
    const renderAgendaOriginal = window.renderizarAgenda;
    window.renderizarAgenda = function () {
      renderAgendaOriginal();
      if (renderizandoExtraAgenda) return;
      renderizandoExtraAgenda = true;
      try {
        melhorarFormularioOriginalAgenda();
        renderizarPainelAgendaSeries();
      } finally {
        renderizandoExtraAgenda = false;
      }
    };
  }

  injetarEstilosAgendaDoses();
  setTimeout(() => {
    melhorarFormularioOriginalAgenda();
    renderizarPainelAgendaSeries();
    renderizarPainelDosesRotina(hojeDataStr());
  }, 600);

  // Reavalia horários das doses a cada 1 minuto (sem fechar edição aberta)
  setInterval(() => {
    if (typeof editandoRegistroId !== "undefined" && editandoRegistroId !== null) return;
    if (obterDosesDoDia(hojeDataStr()).some(d => !d.info.dadoHora)) {
      if (typeof atualizarTela === "function") atualizarTela();
    }
  }, 60000);
})();

// ---------------------------------------------------------
// EDIÇÃO COMPLETA DE DOSES/SÉRIES (MESMO JÁ DADAS)
// + SOM RELAXANTE / RUÍDO BRANCO & TIMER DE RELAXAMENTO (OFFLINE)
// ---------------------------------------------------------
(function () {
  const RE_DOSE = /\[DOSE:([a-z0-9]+):(\d+)\/(\d+):([^:\]]+):(\d+)d(:ROT)?\]/i;
  const RE_DADO = /\[DADO:(\d{2}:\d{2})(?::(\d+))?\]/i;

  function esc(txt) {
    return typeof escaparHtmlSeguro === "function"
      ? escaparHtmlSeguro(txt)
      : String(txt || "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
  }

  function hojeStr() {
    return typeof dataLocal === "function" ? dataLocal(new Date()) : new Date().toISOString().slice(0, 10);
  }

  function agoraHoraStr() {
    return typeof formatarHora === "function" ? formatarHora(new Date()) : new Date().toTimeString().slice(0, 5);
  }

  function parseData(str) {
    if (typeof parseDataLocal === "function") return parseDataLocal(str);
    const [a, m, d] = String(str || hojeStr()).split("-").map(Number);
    return new Date(a, (m || 1) - 1, d || 1, 0, 0, 0, 0);
  }

  function formatarDataBR(str) {
    const p = String(str || "").split("-");
    return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : str;
  }

  function formatarDataCurta(str) {
    const p = String(str || "").split("-");
    return p.length === 3 ? `${p[2]}/${p[1]}` : str;
  }

  function parseDoseInfo(ev) {
    const obs = String(ev?.obs || "");
    const m = obs.match(RE_DOSE);
    if (!m) return null;
    const md = obs.match(RE_DADO);
    return {
      grupoId: m[1],
      num: Number(m[2]),
      total: Number(m[3]),
      freq: m[4],
      dias: Number(m[5]),
      logRotina: Boolean(m[6]),
      dadoHora: md ? md[1] : null,
      rotinaId: md && md[2] ? Number(md[2]) : 0
    };
  }

  function extrairCamposObsDose(obsRaw) {
    const semTags = String(obsRaw || "")
      .replace(/\s*•?\s*\[DOSE:[^\]]+\]/gi, "")
      .replace(/\s*•?\s*\[DADO:[^\]]+\]/gi, "")
      .trim();
    const partes = semTags ? semTags.split(/\s*•\s*/).filter(Boolean) : [];
    let nomeOutro = "";
    const notas = [];
    for (const p of partes) {
      const mPara = p.match(/^Para:\s*(.+)$/i);
      if (mPara) {
        const val = mPara[1].trim();
        if (!/^Demais$/i.test(val) && !/^Outro$/i.test(val)) nomeOutro = val;
      } else {
        notas.push(p);
      }
    }
    return { nomeOutro, notaLimpa: notas.join(" • ") };
  }

  function montarObsDose(info, quem, nomeOutro, notaLimpa, estaDada, horaDada, rotinaId) {
    const partes = [];
    const outroTrim = String(nomeOutro || "").trim();
    if (quem === "outro" && outroTrim) {
      partes.push(`Para: ${outroTrim}`);
    } else if (quem === "demais") {
      partes.push("Para: Demais");
    } else if (quem === "outro") {
      partes.push("Para: Outro");
    }
    if (notaLimpa && String(notaLimpa).trim()) {
      partes.push(String(notaLimpa).trim());
    }
    const rotFlag = info.logRotina ? ":ROT" : "";
    partes.push(`[DOSE:${info.grupoId}:${info.num}/${info.total}:${info.freq}:${info.dias}d${rotFlag}]`);
    if (estaDada && horaDada) {
      partes.push(`[DADO:${horaDada}:${rotinaId || 0}]`);
    }
    return partes.join(" • ");
  }

  function injetarEstilosExtrasV2() {
    if (document.getElementById("bf-estilos-edit-som")) return;
    const style = document.createElement("style");
    style.id = "bf-estilos-edit-som";
    style.textContent = `
      .bf-acoes-inline {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .bf-modal-overlay {
        position: fixed;
        inset: 0;
        z-index: 10002;
        background: rgba(0, 0, 0, 0.58);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 16px;
      }
      .bf-modal-overlay.aberto { display: flex; }
      .bf-modal-card {
        width: 100%;
        max-width: 460px;
        max-height: 88vh;
        overflow-y: auto;
        background: var(--card-bg, #FFFFFF);
        color: var(--texto, #2C3A47);
        border: 1.5px solid var(--borda-sutil, #C8BCAA);
        border-radius: 18px;
        padding: 18px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .bf-modal-card h3 {
        margin: 0;
        font-size: 16px;
      }
      .bf-modal-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 9px;
      }
      .bf-modal-grid .bf-full { grid-column: 1 / -1; }
      @media (max-width: 480px) {
        .bf-modal-grid { grid-template-columns: 1fr; }
      }
      .bf-serie-doses-scroll {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 240px;
        overflow-y: auto;
        padding-right: 2px;
        border-top: 1px solid var(--borda-sutil, #C8BCAA);
        padding-top: 10px;
      }
      .bf-som-tabs {
        display: flex;
        gap: 6px;
        margin-top: 10px;
      }
      .bf-som-tab {
        flex: 1;
        padding: 7px 10px;
        border-radius: 999px;
        border: 1px solid var(--borda-sutil, #C8BCAA);
        background: transparent;
        color: var(--texto, #2C3A47);
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
      }
      .bf-som-tab.ativo {
        background: var(--azul-sereno, #637B8B);
        color: #FFFFFF;
        border-color: var(--azul-sereno, #637B8B);
      }
      .bf-som-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
      }
      .bf-som-chip {
        padding: 7px 11px;
        border-radius: 999px;
        border: 1px solid var(--borda-sutil, #C8BCAA);
        background: var(--bg, #F5F1E8);
        color: var(--texto, #2C3A47);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }
      .bf-som-chip.ativo {
        background: var(--azul-suave, rgba(99, 123, 139, 0.16));
        border-color: var(--azul-sereno, #637B8B);
        color: var(--azul-sereno, #637B8B);
      }
      .bf-som-timer-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
        margin-top: 8px;
      }
      .bf-som-timer-btn {
        padding: 5px 10px;
        border-radius: 999px;
        border: 1px solid var(--borda-sutil, #C8BCAA);
        background: transparent;
        color: var(--texto, #2C3A47);
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
      }
      .bf-som-timer-btn.ativo {
        background: var(--azul-sereno, #637B8B);
        color: #FFFFFF;
        border-color: var(--azul-sereno, #637B8B);
      }
      .bf-som-display {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        margin-top: 10px;
        padding: 10px 12px;
        border-radius: 12px;
        background: var(--bg, #F5F1E8);
        border: 1px solid var(--borda-sutil, #C8BCAA);
      }
      .bf-som-countdown {
        font-size: 20px;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        color: var(--azul-sereno, #637B8B);
      }
      .bf-som-aviso {
        margin-top: 10px;
        font-size: 11.5px;
        line-height: 1.45;
        color: var(--cinza, #667);
        background: var(--bg, #F5F1E8);
        border-left: 3px solid var(--azul-sereno, #637B8B);
        padding: 8px 10px;
        border-radius: 8px;
      }
      .bf-resp-wrap {
        display: none;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        padding: 16px 8px 6px;
        text-align: center;
      }
      .bf-resp-wrap.visivel { display: flex; }
      .bf-resp-circulo {
        width: 104px;
        height: 104px;
        border-radius: 50%;
        background: var(--azul-suave, rgba(99, 123, 139, 0.2));
        border: 3px solid var(--azul-sereno, #637B8B);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 15px;
        color: var(--azul-sereno, #637B8B);
        transform: scale(0.76);
        transition: transform 4s ease-in-out;
      }
      .bf-resp-circulo.inspirar { transform: scale(1.12); transition-duration: 4s; }
      .bf-resp-circulo.segurar { transform: scale(1.12); transition-duration: 0.4s; }
      .bf-resp-circulo.soltar { transform: scale(0.74); transition-duration: 6s; }
      .bf-mini-player {
        position: fixed;
        left: 50%;
        transform: translateX(-50%);
        bottom: 78px;
        z-index: 9900;
        display: none;
        align-items: center;
        gap: 10px;
        max-width: calc(100vw - 24px);
        background: var(--azul-sereno, #637B8B);
        color: #FFFFFF;
        padding: 8px 12px 8px 14px;
        border-radius: 999px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
        font-size: 12.5px;
        font-weight: 700;
      }
      .bf-mini-player.ativo { display: flex; }
      .bf-mini-player button {
        border: none;
        background: rgba(255, 255, 255, 0.22);
        color: #FFFFFF;
        border-radius: 999px;
        padding: 5px 10px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================
  // PARTE 1: EDITAR DOSE INDIVIDUAL (MESMO JÁ DADA) E SÉRIE
  // =========================================================
  window.abrirEditorDoseAgenda = function (doseId) {
    if (typeof compromissos === "undefined") return;
    const ev = compromissos.find(c => String(c.id) === String(doseId));
    if (!ev) return;
    const info = parseDoseInfo(ev);
    if (!info) return;

    let modal = document.getElementById("bfModalEditarDose");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "bfModalEditarDose";
      modal.className = "bf-modal-overlay";
      document.body.appendChild(modal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("aberto");
      });
    }

    const { nomeOutro, notaLimpa } = extrairCamposObsDose(ev.obs);
    const jaDada = Boolean(info.dadoHora);

    modal.innerHTML = `
      <div class="bf-modal-card">
        <span class="etiqueta" style="margin:0;">EDITAR DOSE ${info.num}/${info.total}</span>
        <h3>${esc(ev.titulo)}</h3>
        <div class="bf-modal-grid">
          <label class="bf-campo bf-full">
            Título do evento / remédio:
            <input type="text" id="bfEdTitulo" value="${esc(ev.titulo)}">
          </label>
          <label class="bf-campo">
            Para quem é:
            <select id="bfEdQuem">
              <option value="bebe" ${ev.quem === "bebe" ? "selected" : ""}>Bebê</option>
              <option value="mae" ${ev.quem === "mae" ? "selected" : ""}>Mamãe</option>
              <option value="demais" ${ev.quem === "demais" ? "selected" : ""}>Demais</option>
              <option value="outro" ${ev.quem === "outro" ? "selected" : ""}>Outro</option>
            </select>
          </label>
          <label class="bf-campo" id="bfEdOutroWrap" style="display:${ev.quem === "outro" ? "flex" : "none"};">
            Quem é?
            <input type="text" id="bfEdOutro" value="${esc(nomeOutro)}" placeholder="Ex.: Papai, Vovó...">
          </label>
          <label class="bf-campo">
            Data prevista:
            <input type="date" id="bfEdData" value="${esc(ev.data)}">
          </label>
          <label class="bf-campo">
            Horário previsto:
            <input type="time" id="bfEdHora" value="${esc(ev.hora || "")}">
          </label>
          <label class="bf-campo bf-full">
            Observação:
            <input type="text" id="bfEdObs" value="${esc(notaLimpa)}" placeholder="Ex.: 5 ml após mamar">
          </label>
          <label class="bf-check-linha bf-full">
            <input type="checkbox" id="bfEdDada" ${jaDada ? "checked" : ""}>
            <span>Esta dose já foi dada / concluída</span>
          </label>
          <label class="bf-campo bf-full" id="bfEdHoraDadaWrap" style="display:${jaDada ? "flex" : "none"};">
            Horário em que foi realmente dado:
            <input type="time" id="bfEdHoraDada" value="${esc(info.dadoHora || agoraHoraStr())}">
          </label>
        </div>
        <div class="bf-acoes-inline" style="justify-content:flex-end; margin-top:6px;">
          <button type="button" class="bf-btn-mini sec" id="bfEdCancelar">Cancelar</button>
          <button type="button" class="bf-btn-mini" id="bfEdSalvar">Salvar alterações</button>
        </div>
      </div>
    `;

    const selQuem = modal.querySelector("#bfEdQuem");
    const outroWrap = modal.querySelector("#bfEdOutroWrap");
    const chkDada = modal.querySelector("#bfEdDada");
    const horaDadaWrap = modal.querySelector("#bfEdHoraDadaWrap");

    selQuem.addEventListener("change", () => {
      outroWrap.style.display = selQuem.value === "outro" ? "flex" : "none";
    });
    chkDada.addEventListener("change", () => {
      horaDadaWrap.style.display = chkDada.checked ? "flex" : "none";
    });
    modal.querySelector("#bfEdCancelar").addEventListener("click", () => {
      modal.classList.remove("aberto");
    });

    modal.querySelector("#bfEdSalvar").addEventListener("click", () => {
      const novoTitulo = modal.querySelector("#bfEdTitulo").value.trim();
      const novoQuem = selQuem.value || "bebe";
      const novoOutro = modal.querySelector("#bfEdOutro").value.trim();
      const dataAntiga = ev.data;
      const novaData = modal.querySelector("#bfEdData").value || dataAntiga;
      const novaHora = modal.querySelector("#bfEdHora").value || "";
      const novaNota = modal.querySelector("#bfEdObs").value.trim();
      const agoraDada = chkDada.checked;
      const novaHoraDada = (modal.querySelector("#bfEdHoraDada").value || agoraHoraStr()).slice(0, 5);

      if (!novoTitulo) {
        alert("Informe o título do evento ou remédio.");
        return;
      }

      let rotinaId = info.rotinaId || 0;
      if (agoraDada) {
        if (rotinaId > 0 && typeof registros !== "undefined" && Array.isArray(registros)) {
          const reg = registros.find(r => Number(r.id) === rotinaId);
          if (reg) {
            const dataReg = novaData !== dataAntiga ? novaData : (reg.data || novaData);
            const [hh, mm] = novaHoraDada.split(":").map(Number);
            const dtReg = parseData(dataReg);
            dtReg.setHours(Number.isFinite(hh) ? hh : 0, Number.isFinite(mm) ? mm : 0, 0, 0);
            reg.data = dataReg;
            reg.horario = novaHoraDada;
            reg.timestamp = dtReg.getTime();
            reg.remedioNome = `${novoTitulo} (${novaHora || "dose"})`;
            reg.obs = `${novoTitulo} • Dose ${info.num}/${info.total} (prevista ${novaHora || "--:--"})${novaNota ? ` • ${novaNota}` : ""}`;
          }
        } else if (info.logRotina && typeof registrar === "function") {
          rotinaId = Date.now() + Math.floor(Math.random() * 999);
          const [hh, mm] = novaHoraDada.split(":").map(Number);
          const dtReg = parseData(novaData);
          dtReg.setHours(Number.isFinite(hh) ? hh : 0, Number.isFinite(mm) ? mm : 0, 0, 0);
          registrar("Vitamina / Remédio", {
            idCustom: rotinaId,
            dataCustom: dtReg,
            remedioNomeCustom: `${novoTitulo} (${novaHora || "dose"})`,
            obsCustom: `${novoTitulo} • Dose ${info.num}/${info.total} (prevista ${novaHora || "--:--"})${novaNota ? ` • ${novaNota}` : ""}`
          });
        }
      } else {
        if (rotinaId > 0 && typeof registros !== "undefined" && Array.isArray(registros)) {
          registros = registros.filter(r => Number(r.id) !== rotinaId);
        }
        rotinaId = 0;
      }

      ev.titulo = novoTitulo;
      ev.quem = novoQuem;
      ev.data = novaData;
      ev.hora = novaHora;
      ev.obs = montarObsDose(info, novoQuem, novoOutro, novaNota, agoraDada, novaHoraDada, rotinaId);

      if (typeof salvar === "function") salvar();
      if (typeof atualizarTela === "function") atualizarTela();
      modal.classList.remove("aberto");
    });

    modal.classList.add("aberto");
  };

  window.abrirEditorSerieAgenda = function (grupoId) {
    if (typeof compromissos === "undefined") return;
    const itensSerie = compromissos
      .filter(c => parseDoseInfo(c)?.grupoId === grupoId)
      .sort((a, b) => `${a.data} ${a.hora || ""}`.localeCompare(`${b.data} ${b.hora || ""}`));
    if (itensSerie.length === 0) return;

    let modal = document.getElementById("bfModalEditarSerie");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "bfModalEditarSerie";
      modal.className = "bf-modal-overlay";
      document.body.appendChild(modal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("aberto");
      });
    }

    const primeiro = itensSerie[0];
    const { nomeOutro, notaLimpa } = extrairCamposObsDose(primeiro.obs);

    modal.innerHTML = `
      <div class="bf-modal-card">
        <span class="etiqueta" style="margin:0;">EDITAR SÉRIE (${itensSerie.length} DOSES)</span>
        <h3>${esc(primeiro.titulo)}</h3>
        <div class="bf-modal-grid">
          <label class="bf-campo bf-full">
            Título para todas as doses:
            <input type="text" id="bfSerTitulo" value="${esc(primeiro.titulo)}">
          </label>
          <label class="bf-campo">
            Para quem é:
            <select id="bfSerQuem">
              <option value="bebe" ${primeiro.quem === "bebe" ? "selected" : ""}>Bebê</option>
              <option value="mae" ${primeiro.quem === "mae" ? "selected" : ""}>Mamãe</option>
              <option value="demais" ${primeiro.quem === "demais" ? "selected" : ""}>Demais</option>
              <option value="outro" ${primeiro.quem === "outro" ? "selected" : ""}>Outro</option>
            </select>
          </label>
          <label class="bf-campo" id="bfSerOutroWrap" style="display:${primeiro.quem === "outro" ? "flex" : "none"};">
            Quem é?
            <input type="text" id="bfSerOutro" value="${esc(nomeOutro)}">
          </label>
          <label class="bf-campo bf-full">
            Observação para todas as doses:
            <input type="text" id="bfSerObs" value="${esc(notaLimpa)}">
          </label>
        </div>
        <div class="bf-acoes-inline" style="justify-content:flex-end;">
          <button type="button" class="bf-btn-mini sec" id="bfSerFechar">Fechar</button>
          <button type="button" class="bf-btn-mini" id="bfSerAplicar">Aplicar a todas</button>
        </div>
        <div class="bf-serie-doses-scroll">
          <small style="font-weight:700; color:var(--cinza);">Toque em Editar em qualquer dose (mesmo já feita):</small>
          ${itensSerie.map(ev => {
            const inf = parseDoseInfo(ev);
            const stTxt = inf.dadoHora ? `Dado às ${inf.dadoHora}` : "Pendente";
            return `
              <div class="bf-serie-item">
                <div>
                  <strong>${formatarDataCurta(ev.data)} ${esc(ev.hora || "--:--")}</strong> • #${inf.num}/${inf.total}<br>
                  <small style="color:${inf.dadoHora ? "#2E8B57" : "var(--cinza)"}; font-weight:600;">${esc(stTxt)}</small>
                </div>
                <button type="button" class="bf-btn-mini sec" data-bf-ser-edit="${esc(ev.id)}">Editar</button>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    const selQuem = modal.querySelector("#bfSerQuem");
    const outroWrap = modal.querySelector("#bfSerOutroWrap");
    selQuem.addEventListener("change", () => {
      outroWrap.style.display = selQuem.value === "outro" ? "flex" : "none";
    });
    modal.querySelector("#bfSerFechar").addEventListener("click", () => {
      modal.classList.remove("aberto");
    });

    modal.querySelectorAll("[data-bf-ser-edit]").forEach(btn => {
      btn.addEventListener("click", () => {
        modal.classList.remove("aberto");
        window.abrirEditorDoseAgenda(btn.dataset.bfSerEdit);
      });
    });

    modal.querySelector("#bfSerAplicar").addEventListener("click", () => {
      const novoTitulo = modal.querySelector("#bfSerTitulo").value.trim();
      if (!novoTitulo) {
        alert("Informe o título.");
        return;
      }
      const novoQuem = selQuem.value || "bebe";
      const novoOutro = modal.querySelector("#bfSerOutro").value.trim();
      const novaNota = modal.querySelector("#bfSerObs").value.trim();

      for (const ev of itensSerie) {
        const inf = parseDoseInfo(ev);
        if (!inf) continue;
        ev.titulo = novoTitulo;
        ev.quem = novoQuem;
        ev.obs = montarObsDose(inf, novoQuem, novoOutro, novaNota, Boolean(inf.dadoHora), inf.dadoHora, inf.rotinaId);
        if (inf.rotinaId > 0 && typeof registros !== "undefined" && Array.isArray(registros)) {
          const reg = registros.find(r => Number(r.id) === inf.rotinaId);
          if (reg) {
            reg.remedioNome = `${novoTitulo} (${ev.hora || "dose"})`;
            reg.obs = `${novoTitulo} • Dose ${inf.num}/${inf.total} (prevista ${ev.hora || "--:--"})${novaNota ? ` • ${novaNota}` : ""}`;
          }
        }
      }
      if (typeof salvar === "function") salvar();
      if (typeof atualizarTela === "function") atualizarTela();
      modal.classList.remove("aberto");
    });

    modal.classList.add("aberto");
  };

  function injetarBotoesEditar() {
    document.querySelectorAll(".bf-dose-item:not([data-bf-edit-ready])").forEach(item => {
      item.setAttribute("data-bf-edit-ready", "1");
      const btnAcao = item.querySelector("[data-bf-dar], [data-bf-desfazer]");
      if (!btnAcao) return;
      const doseId = btnAcao.dataset.bfDar || btnAcao.dataset.bfDesfazer;
      if (!doseId) return;

      const wrap = document.createElement("div");
      wrap.className = "bf-acoes-inline";
      const btnEdit = document.createElement("button");
      btnEdit.type = "button";
      btnEdit.className = "bf-btn-mini sec";
      btnEdit.textContent = "Editar";
      btnEdit.addEventListener("click", () => window.abrirEditorDoseAgenda(doseId));
      btnAcao.parentNode.insertBefore(wrap, btnAcao);
      wrap.appendChild(btnEdit);
      wrap.appendChild(btnAcao);
    });

    document.querySelectorAll(".bf-serie-item:not([data-bf-edit-ready])").forEach(item => {
      item.setAttribute("data-bf-edit-ready", "1");
      const btnRem = item.querySelector("[data-bf-remover-serie]");
      if (!btnRem) return;
      const grupoId = btnRem.dataset.bfRemoverSerie;
      if (!grupoId) return;

      const wrap = document.createElement("div");
      wrap.className = "bf-acoes-inline";
      const btnEditSer = document.createElement("button");
      btnEditSer.type = "button";
      btnEditSer.className = "bf-btn-mini sec";
      btnEditSer.textContent = "Editar série";
      btnEditSer.addEventListener("click", () => window.abrirEditorSerieAgenda(grupoId));
      btnRem.parentNode.insertBefore(wrap, btnRem);
      wrap.appendChild(btnEditSer);
      wrap.appendChild(btnRem);
    });
  }

  // =========================================================
  // PARTE 2: SOM RELAXANTE / RUÍDO BRANCO & RESPIRAÇÃO (OFFLINE)
  // =========================================================
  const SONS = [
    { id: "branco", label: "Ruído branco" },
    { id: "rosa", label: "Ruído rosa" },
    { id: "marrom", label: "Ruído marrom" },
    { id: "chuva", label: "Chuva suave" },
    { id: "ventilador", label: "Ventilador" }
  ];
  const TIMERS_MIN = [5, 15, 30, 45, 60, 90, 0];

  let audioCtx = null;
  const buffersCache = {};
  let tocando = false;
  let somAtual = "marrom";
  let timerMinutos = 30;
  let volumePct = 35;
  let fimTimerTs = 0;
  let tickTimerId = null;
  let playToken = 0;
  let activeNodes = null;

  let respInterval = null;
  let respRodando = false;

  function calcGain(pct) {
    const n = Math.max(0, Math.min(100, Number(pct) || 0)) / 100;
    return Math.max(0.0001, n * n * 0.65);
  }

  function gerarBufferRuido(ctx, tipo) {
    const chave = `${tipo}-${ctx.sampleRate}`;
    if (buffersCache[chave]) return buffersCache[chave];

    const sr = ctx.sampleRate;
    const len = sr * 4;
    const fadeLen = Math.min(4096, Math.floor(len / 8));
    const totalLen = len + fadeLen;
    const raw = new Float32Array(totalLen);

    if (tipo === "branco") {
      for (let i = 0; i < totalLen; i++) raw[i] = Math.random() * 2 - 1;
    } else if (tipo === "rosa" || tipo === "chuva") {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < totalLen; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        raw[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.06;
        b6 = w * 0.115926;
      }
    } else {
      let lastOut = 0;
      for (let i = 0; i < totalLen; i++) {
        const w = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * w) / 1.02;
        raw[i] = lastOut;
      }
    }

    let maxAbs = 0;
    for (let i = 0; i < totalLen; i++) {
      const a = Math.abs(raw[i]);
      if (a > maxAbs) maxAbs = a;
    }
    const norm = maxAbs > 0 ? 0.5 / maxAbs : 1;
    for (let i = 0; i < totalLen; i++) raw[i] *= norm;

    const buf = ctx.createBuffer(1, len, sr);
    const out = buf.getChannelData(0);
    for (let i = 0; i < fadeLen; i++) {
      const t = i / fadeLen;
      out[i] = raw[len + i] * (1 - t) + raw[i] * t;
    }
    for (let i = fadeLen; i < len; i++) {
      out[i] = raw[i];
    }

    buffersCache[chave] = buf;
    return buf;
  }

  function desligarNosAtivos(fadeSeg) {
    if (!activeNodes || !audioCtx) {
      activeNodes = null;
      return;
    }
    const nos = activeNodes;
    activeNodes = null;
    const now = audioCtx.currentTime;
    const dur = Math.max(0.15, fadeSeg || 0.4);
    try {
      nos.masterGain.gain.cancelScheduledValues(now);
      nos.masterGain.gain.setValueAtTime(Math.max(0.0001, nos.masterGain.gain.value), now);
      nos.masterGain.gain.linearRampToValueAtTime(0.0001, now + dur);
    } catch {}
    setTimeout(() => {
      try { nos.source.stop(); } catch {}
      try { if (nos.lfo) nos.lfo.stop(); } catch {}
      try { nos.source.disconnect(); } catch {}
      try { nos.filter.disconnect(); } catch {}
      try { if (nos.modGain) nos.modGain.disconnect(); } catch {}
      try { if (nos.lfo) nos.lfo.disconnect(); } catch {}
      try { if (nos.lfoGain) nos.lfoGain.disconnect(); } catch {}
      try { nos.masterGain.disconnect(); } catch {}
    }, Math.round(dur * 1000) + 120);
  }

  function formatarContagem(msRestantes) {
    const totalSeg = Math.max(0, Math.ceil(msRestantes / 1000));
    const mm = Math.floor(totalSeg / 60);
    const ss = totalSeg % 60;
    return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }

  function atualizarInterfaceSom() {
    const labelSom = SONS.find(s => s.id === somAtual)?.label || "Som";
    const textoTempo = !tocando
      ? (timerMinutos > 0 ? `${String(timerMinutos).padStart(2, "0")}:00` : "∞")
      : (timerMinutos > 0 && fimTimerTs ? formatarContagem(fimTimerTs - Date.now()) : "∞");

    const cd = document.getElementById("bfSomCountdown");
    if (cd) cd.textContent = textoTempo;

    const st = document.getElementById("bfSomStatusTxt");
    if (st) st.textContent = tocando ? `Tocando: ${labelSom}` : `Parado • ${labelSom}`;

    const btnPlay = document.getElementById("bfBtnPlaySom");
    if (btnPlay) btnPlay.textContent = tocando ? "Parar som" : "Iniciar som";

    document.querySelectorAll(".bf-som-chip").forEach(el => {
      el.classList.toggle("ativo", el.dataset.som === somAtual);
    });
    document.querySelectorAll(".bf-som-timer-btn").forEach(el => {
      el.classList.toggle("ativo", Number(el.dataset.min) === timerMinutos);
    });

    const mini = document.getElementById("bfMiniPlayerSom");
    if (mini) {
      mini.classList.toggle("ativo", tocando);
      const miniTxt = mini.querySelector("#bfMiniTxt");
      if (miniTxt) miniTxt.textContent = `${labelSom} • ${textoTempo}`;
    }
  }

  function pararSom(fadeSeg = 0.4) {
    playToken++;
    tocando = false;
    fimTimerTs = 0;
    if (tickTimerId) {
      clearInterval(tickTimerId);
      tickTimerId = null;
    }
    desligarNosAtivos(fadeSeg);
    atualizarInterfaceSom();
  }

  function iniciarSom(tipo) {
    if (tipo) somAtual = tipo;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      alert("Este navegador não suporta geração de áudio local.");
      return;
    }
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    desligarNosAtivos(0.25);
    if (tickTimerId) {
      clearInterval(tickTimerId);
      tickTimerId = null;
    }

    const myToken = ++playToken;
    const source = audioCtx.createBufferSource();
    source.buffer = gerarBufferRuido(audioCtx, somAtual);
    source.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    if (somAtual === "branco") { filter.frequency.value = 5000; filter.Q.value = 0.7; }
    else if (somAtual === "rosa") { filter.frequency.value = 2800; filter.Q.value = 0.6; }
    else if (somAtual === "chuva") { filter.frequency.value = 1600; filter.Q.value = 0.5; }
    else if (somAtual === "ventilador") { filter.frequency.value = 320; filter.Q.value = 2.0; }
    else { filter.frequency.value = 700; filter.Q.value = 0.7; }

    const masterGain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(calcGain(volumePct), now + 1.1);

    let lfo = null;
    let lfoGain = null;
    let modGain = null;

    source.connect(filter);
    if (somAtual === "chuva") {
      modGain = audioCtx.createGain();
      modGain.gain.value = 0.85;
      lfo = audioCtx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = 0.08;
      lfoGain = audioCtx.createGain();
      lfoGain.gain.value = 0.14;
      lfo.connect(lfoGain);
      lfoGain.connect(modGain.gain);
      filter.connect(modGain);
      modGain.connect(masterGain);
      lfo.start();
    } else {
      filter.connect(masterGain);
    }
    masterGain.connect(audioCtx.destination);
    source.start();

    activeNodes = { source, filter, masterGain, lfo, lfoGain, modGain };
    tocando = true;
    fimTimerTs = timerMinutos > 0 ? Date.now() + timerMinutos * 60000 : 0;
    atualizarInterfaceSom();

    tickTimerId = setInterval(() => {
      if (myToken !== playToken || !tocando) {
        clearInterval(tickTimerId);
        tickTimerId = null;
        return;
      }
      if (timerMinutos > 0 && fimTimerTs && Date.now() >= fimTimerTs) {
        pararSom(6);
        return;
      }
      atualizarInterfaceSom();
    }, 1000);
  }

  function pararRespiracao() {
    respRodando = false;
    if (respInterval) {
      clearTimeout(respInterval);
      respInterval = null;
    }
    const c = document.getElementById("bfRespCirculo");
    const t = document.getElementById("bfRespFaseTxt");
    const b = document.getElementById("bfBtnResp");
    if (c) { c.className = "bf-resp-circulo"; c.textContent = "4-4-6"; }
    if (t) t.textContent = "Ritmo calmo: inspire por 4s, segure 4s e solte devagar por 6s.";
    if (b) b.textContent = "Iniciar respiração";
  }

  function cicloRespiracao(etapa) {
    if (!respRodando) return;
    const c = document.getElementById("bfRespCirculo");
    const t = document.getElementById("bfRespFaseTxt");
    if (!c || !t) { pararRespiracao(); return; }

    if (etapa === 0) {
      c.className = "bf-resp-circulo inspirar";
      c.textContent = "Inspire";
      t.textContent = "Puxe o ar devagar pelo nariz (4 segundos)";
      respInterval = setTimeout(() => cicloRespiracao(1), 4000);
    } else if (etapa === 1) {
      c.className = "bf-resp-circulo segurar";
      c.textContent = "Segure";
      t.textContent = "Mantenha suave por 4 segundos";
      respInterval = setTimeout(() => cicloRespiracao(2), 4000);
    } else {
      c.className = "bf-resp-circulo soltar";
      c.textContent = "Solte";
      t.textContent = "Solte o ar bem devagar pela boca (6 segundos)";
      respInterval = setTimeout(() => cicloRespiracao(0), 6000);
    }
  }

  function garantirPainelSom() {
    const host = document.getElementById("pagina-rotina") || document.querySelector(".main");
    if (!host || document.getElementById("bfCardSomRelaxante")) return;

    const det = document.createElement("details");
    det.id = "bfCardSomRelaxante";
    det.className = "bf-agenda-box";
    det.innerHTML = `
      <summary>
        <span>Som relaxante / Ruído branco & timer (teste offline)</span>
        <span style="color:var(--azul-sereno);">Abrir ▾</span>
      </summary>
      <div class="bf-som-tabs">
        <button type="button" class="bf-som-tab ativo" data-tab="som">Ruído branco</button>
        <button type="button" class="bf-som-tab" data-tab="resp">Respiração calma</button>
      </div>

      <div id="bfAbaSom">
        <div class="bf-som-chips">
          ${SONS.map(s => `<button type="button" class="bf-som-chip" data-som="${s.id}">${esc(s.label)}</button>`).join("")}
        </div>
        <div class="bf-som-timer-row">
          <small style="font-weight:700; color:var(--cinza);">Timer:</small>
          ${TIMERS_MIN.map(m => `<button type="button" class="bf-som-timer-btn" data-min="${m}">${m === 0 ? "Contínuo" : `${m} min`}</button>`).join("")}
        </div>
        <label class="bf-campo" style="margin-top:10px;">
          Volume no app: <span id="bfVolLabel">${volumePct}%</span>
          <input type="range" id="bfSomVolume" min="5" max="100" step="1" value="${volumePct}">
        </label>
        <div class="bf-som-display">
          <div>
            <div class="bf-som-countdown" id="bfSomCountdown">30:00</div>
            <small id="bfSomStatusTxt" style="color:var(--cinza); font-weight:600;">Parado</small>
          </div>
          <button type="button" id="bfBtnPlaySom" class="btn-criar-evento" style="padding:9px 16px;">Iniciar som</button>
        </div>
        <div class="bf-som-aviso">
          <strong>Uso seguro:</strong> deixe o som baixo (cerca de 50 dB ou menos no berço, nível de chuva leve ou geladeira silenciosa) e mantenha o aparelho longe do berço (referência prática: ~2 m, nunca dentro nem na grade). Prefira usar com timer.
        </div>
      </div>

      <div id="bfAbaResp" class="bf-resp-wrap">
        <div id="bfRespCirculo" class="bf-resp-circulo">4-4-6</div>
        <small id="bfRespFaseTxt" style="color:var(--cinza); font-weight:600;">Ritmo calmo: inspire por 4s, segure 4s e solte devagar por 6s.</small>
        <button type="button" id="bfBtnResp" class="bf-btn-mini">Iniciar respiração</button>
      </div>
    `;

    const ref =
      document.getElementById("painelDosesHoje") ||
      document.getElementById("painelCentralCuidados") ||
      host.querySelector("#painelPrevisao");
    if (ref && ref.parentNode === host) {
      host.insertBefore(det, ref.nextSibling);
    } else {
      host.appendChild(det);
    }

    // Mini player flutuante (visível só enquanto o som estiver tocando)
    if (!document.getElementById("bfMiniPlayerSom")) {
      const mini = document.createElement("div");
      mini.id = "bfMiniPlayerSom";
      mini.className = "bf-mini-player";
      mini.innerHTML = `<span id="bfMiniTxt">Som</span><button type="button" id="bfMiniStop">Parar</button>`;
      document.body.appendChild(mini);
      mini.querySelector("#bfMiniStop").addEventListener("click", () => pararSom(0.4));
    }

    det.querySelectorAll(".bf-som-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        const ehSom = tab.dataset.tab === "som";
        det.querySelectorAll(".bf-som-tab").forEach(t => t.classList.toggle("ativo", t === tab));
        det.querySelector("#bfAbaSom").style.display = ehSom ? "block" : "none";
        det.querySelector("#bfAbaResp").classList.toggle("visivel", !ehSom);
      });
    });

    det.querySelectorAll(".bf-som-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        somAtual = chip.dataset.som;
        if (tocando) iniciarSom(somAtual);
        else atualizarInterfaceSom();
      });
    });

    det.querySelectorAll(".bf-som-timer-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        timerMinutos = Number(btn.dataset.min);
        if (tocando) fimTimerTs = timerMinutos > 0 ? Date.now() + timerMinutos * 60000 : 0;
        atualizarInterfaceSom();
      });
    });

    det.querySelector("#bfSomVolume").addEventListener("input", (e) => {
      volumePct = Number(e.target.value);
      det.querySelector("#bfVolLabel").textContent = `${volumePct}%`;
      if (activeNodes && audioCtx && tocando) {
        activeNodes.masterGain.gain.setTargetAtTime(calcGain(volumePct), audioCtx.currentTime, 0.08);
      }
    });

    det.querySelector("#bfBtnPlaySom").addEventListener("click", () => {
      if (tocando) pararSom(0.5);
      else iniciarSom(somAtual);
    });

    det.querySelector("#bfBtnResp").addEventListener("click", () => {
      if (respRodando) {
        pararRespiracao();
      } else {
        respRodando = true;
        det.querySelector("#bfBtnResp").textContent = "Parar respiração";
        cicloRespiracao(0);
      }
    });

    atualizarInterfaceSom();
  }

  // Inicialização e observador leve para manter os botões Editar sempre presentes
  injetarEstilosExtrasV2();
  injetarBotoesEditar();
  garantirPainelSom();

  const observer = new MutationObserver(() => {
    if (document.querySelector(".bf-dose-item:not([data-bf-edit-ready]), .bf-serie-item:not([data-bf-edit-ready])")) {
      injetarBotoesEditar();
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });

  setTimeout(() => {
    injetarBotoesEditar();
    garantirPainelSom();
  }, 900);
})();