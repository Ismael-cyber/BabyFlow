// ==========================================
// SISTEMA DE ÍCONES MINIMALISTAS (OUTLINE STROKE)
// ==========================================
const iconesPaths = {
  // Navegação e Interface
  menu: '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>',
  casa: '<path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5z"/><line x1="9.5" y1="15" x2="14.5" y2="15"/>',
  capsula: '<rect x="5" y="9" width="14" height="6" rx="3" transform="rotate(-45 12 12)"/><line x1="9.8" y1="9.8" x2="14.2" y2="14.2"/>',
  grafico: '<rect x="4" y="4" width="16" height="16" rx="3"/><line x1="8.5" y1="15.5" x2="8.5" y2="12"/><line x1="12" y1="15.5" x2="12" y2="8.5"/><line x1="15.5" y1="15.5" x2="15.5" y2="10.5"/>',
  calendario: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><line x1="8" y1="3.5" x2="8" y2="6.5"/><line x1="16" y1="3.5" x2="16" y2="6.5"/><line x1="4" y1="9.5" x2="20" y2="9.5"/><line x1="9" y1="14" x2="15" y2="14"/>',
  mensagem: '<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 3.5V16H7.5A2.5 2.5 0 0 1 5 13.5v-7z"/><line x1="9" y1="9.5" x2="15" y2="9.5"/><line x1="9" y1="12.5" x2="12.5" y2="12.5"/>',
  engrenagem: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  sino: '<path d="M18 8.5a6 6 0 0 0-12 0c0 6.5-2.5 8-2.5 8h17S18 15 18 8.5"/><path d="M13.73 20a2 2 0 0 1-3.46 0"/>',
  estrela: '<polygon points="12 3 14.6 8.5 20.5 9.3 16.2 13.4 17.3 19.3 12 16.4 6.7 19.3 7.8 13.4 3.5 9.3 9.4 8.5 12 3"/>',
  alerta: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  bandeira: '<path d="M5 4v16"/><path d="M5 4h11l-2 4 2 4H5"/>',
  nuvem: '<path d="M7.5 18h9.5a3.5 3.5 0 0 0 .4-6.98A5 5 0 0 0 7.7 9.6 3.8 3.8 0 0 0 7.5 18z"/>',
  solNuvem: '<circle cx="8.5" cy="8.5" r="3"/><line x1="8.5" y1="3" x2="8.5" y2="4"/><line x1="3" y1="8.5" x2="4" y2="8.5"/><line x1="4.6" y1="4.6" x2="5.4" y2="5.4"/><path d="M9.5 19h7.5a3 3 0 0 0 .3-5.98A4.2 4.2 0 0 0 9.6 12a3.3 3.3 0 0 0-.1 7z"/>',
  chuva: '<path d="M7.5 15.5h9.5a3.5 3.5 0 0 0 .4-6.98A5 5 0 0 0 7.7 7.1 3.8 3.8 0 0 0 7.5 15.5z"/><line x1="9" y1="18.5" x2="8" y2="21"/><line x1="13" y1="18.5" x2="12" y2="21"/><line x1="17" y1="18.5" x2="16" y2="21"/>',
  coracao: '<path d="M12 20s-7-4.4-7-10.2A4.3 4.3 0 0 1 9.3 5.5c1.3 0 2.2.6 2.7 1.4.5-.8 1.4-1.4 2.7-1.4A4.3 4.3 0 0 1 19 9.8C19 15.6 12 20 12 20z"/>',
  editar: '<path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5z"/><line x1="13" y1="7" x2="17" y2="11"/>',
  copiar: '<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M6 16H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 4h9a1.5 1.5 0 0 1 1.5 1.5V6"/>',
  download: '<path d="M4 15.5v2A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5v-2"/><polyline points="8 11 12 15 16 11"/><line x1="12" y1="4" x2="12" y2="15"/>',
  upload: '<path d="M4 15.5v2A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5v-2"/><polyline points="8 9 12 5 16 9"/><line x1="12" y1="5" x2="12" y2="16"/>',
  check: '<polyline points="5 12.5 9.5 17 19 7.5"/>',
  broto: '<path d="M12 20v-8"/><path d="M12 12c0-4 3-6.5 6.5-6.5 0 3.5-2.5 6.5-6.5 6.5z"/><path d="M12 14c0-3.2-2.4-5.2-5.2-5.2 0 2.8 2 5.2 5.2 5.2z"/>',
  bebe: '<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5c-.8 1.2-.2 2.4 1 2.4"/><circle cx="9.5" cy="11.5" r="0.6" fill="currentColor"/><circle cx="14.5" cy="11.5" r="0.6" fill="currentColor"/><path d="M9.8 14.5a3 3 0 0 0 4.4 0"/>',
  usuario: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/>',

  // Saúde e Crescimento
  balanca: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10a4 4 0 0 1 8 0"/><line x1="12" y1="10" x2="14" y2="7.5"/>',
  regua: '<path d="M5 16L16 5l3 3L8 19H5v-3z"/><line x1="12" y1="9" x2="13.5" y2="10.5"/><line x1="9.5" y1="11.5" x2="11" y2="13"/>',
  seringa: '<path d="M18 3l3 3"/><path d="M15 6l3 3"/><path d="M7 14l8-8 3 3-8 8H7v-3z"/><line x1="4" y1="20" x2="7" y2="17"/>',

  // Rotina do Bebê (Ações e Eventos)
  mamadeira: '<path d="M10 3h4v2.5h-4z"/><rect x="8.5" y="5.5" width="7" height="2.5" rx="1"/><rect x="7.5" y="8" width="9" height="12.5" rx="2.5"/><line x1="10.5" y1="11.5" x2="13" y2="11.5"/><line x1="10.5" y1="14.5" x2="12.5" y2="14.5"/><line x1="10.5" y1="17.5" x2="13" y2="17.5"/>',
  lua: '<path d="M19.5 14.2A7.5 7.5 0 0 1 9.8 4.5a7.5 7.5 0 1 0 9.7 9.7z"/>',
  sol: '<circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21"/><line x1="3" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21" y2="12"/><line x1="5.6" y1="5.6" x2="7.1" y2="7.1"/><line x1="16.9" y1="16.9" x2="18.4" y2="18.4"/><line x1="18.4" y1="5.6" x2="16.9" y2="7.1"/><line x1="7.1" y1="16.9" x2="5.6" y2="18.4"/>',
  soneca: '<path d="M5 7h5l-5 6h5"/><path d="M13 11h6l-6 7h6"/>',
  despertar: '<path d="M3.5 13.5C5.6 9.8 8.6 8 12 8s6.4 1.8 8.5 5.5c-2.1 3.7-5.1 5.5-8.5 5.5s-6.4-1.8-8.5-5.5z"/><circle cx="12" cy="13.5" r="2.5"/><line x1="12" y1="5" x2="12" y2="6.5"/><line x1="7" y1="6.5" x2="8" y2="8"/><line x1="17" y1="6.5" x2="16" y2="8"/>',
  ninho: '<rect x="5.5" y="3.5" width="13" height="17" rx="6.5"/><rect x="8.8" y="6.8" width="6.4" height="10.4" rx="3.2"/><line x1="10.5" y1="18.8" x2="13.5" y2="18.8"/>',
  gota: '<path d="M12 4.5C12 4.5 6.5 10.6 6.5 14.5a5.5 5.5 0 0 0 11 0C17.5 10.6 12 4.5 12 4.5z"/><path d="M9.8 15.2a2.5 2.5 0 0 0 2.2 1.8"/>',
  fralda: '<path d="M4.5 7h15v3.5c0 4.5-3.2 8-7.5 8s-7.5-3.5-7.5-8V7z"/><line x1="4.5" y1="10" x2="19.5" y2="10"/><path d="M8.5 10v3.5"/><path d="M15.5 10v3.5"/>',
  fraldaDupla: '<path d="M4.5 7h15v3.5c0 4.5-3.2 8-7.5 8s-7.5-3.5-7.5-8V7z"/><line x1="4.5" y1="10" x2="19.5" y2="10"/><circle cx="9.5" cy="13.5" r="1"/><circle cx="14.5" cy="13.5" r="1"/>',
  banho: '<path d="M4 12h16v2.5a4.5 4.5 0 0 1-4.5 4.5h-7A4.5 4.5 0 0 1 4 14.5V12z"/><path d="M7 12V7.5a2 2 0 0 1 4 0"/><line x1="7.5" y1="19" x2="6.5" y2="20.5"/><line x1="16.5" y1="19" x2="17.5" y2="20.5"/>',
  termometro: '<path d="M14 14.2V5.5a2 2 0 0 0-4 0v8.7a3.5 3.5 0 1 0 4 0z"/><circle cx="12" cy="16.8" r="1.2"/><line x1="12" y1="9" x2="12" y2="15.5"/>'
};

function renderIcon(nome, classeExtra = "") {
  const path = iconesPaths[nome] || iconesPaths.nuvem;
  return `<svg class="ui-icon ${classeExtra}" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
}

function hidratarIconesEstaticos() {
  document.querySelectorAll("[data-icon]").forEach(el => {
    el.innerHTML = renderIcon(el.dataset.icon);
  });
}

// ==========================================
// CÁLCULO DE IDADE EXATA (MESES E DIAS)
// ==========================================
function calcularIdadeMesesDias(dataNascStr, dataRefStr = null) {
  if (!dataNascStr) return null;
  const [nAno, nMes, nDia] = dataNascStr.split("-").map(Number);
  const nasc = new Date(nAno, nMes - 1, nDia, 12, 0, 0);

  let ref;
  if (dataRefStr) {
    const [rAno, rMes, rDia] = dataRefStr.split("-").map(Number);
    ref = new Date(rAno, rMes - 1, rDia, 12, 0, 0);
  } else {
    const agora = new Date();
    ref = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), 12, 0, 0);
  }

  if (ref < nasc) return null;

  let meses = (ref.getFullYear() - nasc.getFullYear()) * 12 + (ref.getMonth() - nasc.getMonth());
  let dias = ref.getDate() - nasc.getDate();

  if (dias < 0) {
    meses -= 1;
    const ultimoDiaMesAnterior = new Date(ref.getFullYear(), ref.getMonth(), 0).getDate();
    const diaBase = Math.min(nasc.getDate(), ultimoDiaMesAnterior);
    dias = (ultimoDiaMesAnterior - diaBase) + ref.getDate();
  }

  const partes = [];
  if (meses > 0) {
    partes.push(`${meses} ${meses === 1 ? "mês" : "meses"}`);
  }
  if (dias > 0 || meses === 0) {
    partes.push(`${dias} ${dias === 1 ? "dia" : "dias"}`);
  }

  return {
    meses,
    dias,
    texto: partes.join(" e ")
  };
}

// ==========================================
// CLIMA E PREVISÃO DO TEMPO (OPEN-METEO)
// ==========================================
let dadosClimaAtual = JSON.parse(localStorage.getItem("babyflow-clima-cache") || "null");

function interpretarCodigoClima(code) {
  if (code === 0) return { desc: "Céu limpo e ensolarado", icone: "sol" };
  if (code >= 1 && code <= 3) return { desc: "Parcialmente nublado", icone: "solNuvem" };
  if (code === 45 || code === 48) return { desc: "Neblina / névoa", icone: "nuvem" };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return { desc: "Previsão de chuva", icone: "chuva" };
  if (code >= 95) return { desc: "Pancadas com trovoadas", icone: "chuva" };
  return { desc: "Nublado", icone: "nuvem" };
}

function gerarDicaRoupaBebe(tempAtual, tempMin, tempMax, probChuva) {
  const partes = [];
  if (tempAtual <= 17 || tempMin <= 15) {
    partes.push("Clima mais friozinho: se for sair com o bebê, leve body de manga longa, calça, meias e uma mantinha.");
  } else if (tempAtual >= 28 || tempMax >= 30) {
    partes.push("Dia quente: prefira roupinhas leves de algodão, mantenha o ambiente arejado e ofereça mamadas com mais frequência.");
  } else {
    partes.push("Temperatura agradável para passeios ao ar livre, levando apenas um casaquinho leve de reserva.");
  }

  if (probChuva >= 50) {
    partes.push(`Atenção: ${probChuva}% de chance de chuva hoje — leve capa de chuva do carrinho ou guarda-chuva.`);
  }
  return partes.join(" ");
}

async function sincronizarClimaLocal(forcar = false) {
  const uf = (localUsuario.estado || "SP").toUpperCase();
  const cidade = (localUsuario.cidade || "São Paulo").trim();
  const chaveLocal = `${normalizarTexto(cidade)}|${uf}`;

  if (
    !forcar &&
    dadosClimaAtual &&
    dadosClimaAtual.chaveLocal === chaveLocal &&
    Date.now() - dadosClimaAtual.atualizadoEm < 30 * 60 * 1000
  ) {
    atualizarInterfaceClima();
    return;
  }

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=5&language=pt&format=json`;
    const geoResp = await fetch(geoUrl);
    if (!geoResp.ok) return;
    const geoJson = await geoResp.json();
    const resultados = geoJson.results || [];
    if (resultados.length === 0) return;

    const escolhido = resultados.find(r => r.country_code === "BR") || resultados[0];

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${escolhido.latitude}&longitude=${escolhido.longitude}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=America%2FSao_Paulo&forecast_days=14`;
    const wResp = await fetch(weatherUrl);
    if (!wResp.ok) return;
    const wJson = await wResp.json();

    const porData = {};
    const dias = wJson.daily?.time || [];
    dias.forEach((dt, idx) => {
      porData[dt] = {
        data: dt,
        code: wJson.daily.weather_code[idx],
        max: Math.round(wJson.daily.temperature_2m_max[idx]),
        min: Math.round(wJson.daily.temperature_2m_min[idx]),
        chuva: wJson.daily.precipitation_probability_max[idx] ?? 0
      };
    });

    dadosClimaAtual = {
      chaveLocal,
      cidadeNome: escolhido.name || cidade,
      uf,
      tempAtual: Math.round(wJson.current?.temperature_2m ?? 22),
      codeAtual: wJson.current?.weather_code ?? 1,
      porData,
      atualizadoEm: Date.now()
    };

    localStorage.setItem("babyflow-clima-cache", JSON.stringify(dadosClimaAtual));
    atualizarInterfaceClima();
    renderizarAgenda();
  } catch {
    atualizarInterfaceClima();
  }
}

function atualizarInterfaceClima() {
  const tituloEl = document.getElementById("climaTituloCidade");
  const subEl = document.getElementById("climaSubLocal");
  const conteudoEl = document.getElementById("conteudoPainelClima");

  if (!dadosClimaAtual) {
    if (conteudoEl) {
      conteudoEl.innerHTML = `
        <div class="vazio">
          <span class="vazio-ico">${renderIcon("nuvem")}</span>
          <p>Carregando previsão do tempo para ${localUsuario.cidade || "sua cidade"}...</p>
        </div>
      `;
    }
    return;
  }

  const infoAtual = interpretarCodigoClima(dadosClimaAtual.codeAtual);
  const hojeStr = dataLocal(new Date());
  const hojePrevisao = dadosClimaAtual.porData[hojeStr] || { min: dadosClimaAtual.tempAtual, max: dadosClimaAtual.tempAtual, chuva: 0 };

  const paresIconeTemp = [
    ["iconeClimaDesktop", "tempClimaDesktop"],
    ["iconeClimaMobile", "tempClimaMobile"],
    ["iconeClimaAgenda", "tempClimaAgenda"]
  ];
  paresIconeTemp.forEach(([idIco, idTemp]) => {
    const icoEl = document.getElementById(idIco);
    const tmpEl = document.getElementById(idTemp);
    if (icoEl) icoEl.innerHTML = renderIcon(infoAtual.icone);
    if (tmpEl) tmpEl.textContent = `${dadosClimaAtual.tempAtual}°`;
  });

  if (tituloEl) tituloEl.textContent = `${dadosClimaAtual.cidadeNome} - ${dadosClimaAtual.uf}`;
  if (subEl) subEl.textContent = `Mín ${hojePrevisao.min}° • Máx ${hojePrevisao.max}° • Chuva ${hojePrevisao.chuva}%`;

  if (!conteudoEl) return;

  const dica = gerarDicaRoupaBebe(dadosClimaAtual.tempAtual, hojePrevisao.min, hojePrevisao.max, hojePrevisao.chuva);
  const listaDias = Object.values(dadosClimaAtual.porData).slice(0, 7);

  const diasHtml = listaDias.map((d, idx) => {
    const dtObj = parseDataLocal(d.data);
    const nomeDia = idx === 0
      ? "Hoje"
      : (idx === 1 ? "Amanhã" : dtObj.toLocaleDateString("pt-BR", { weekday: "short", day: "numeric", month: "short" }));
    const infoDia = interpretarCodigoClima(d.code);

    return `
      <div class="clima-dia-row">
        <div class="clima-dia-esq">
          ${renderIcon(infoDia.icone)}
          <div>
            <strong style="text-transform:capitalize;">${nomeDia}</strong>
            <small style="display:block; color:var(--cinza); font-size:11px;">${infoDia.desc}</small>
          </div>
        </div>
        <div class="clima-dia-dir">
          ${d.chuva > 0 ? `<span class="clima-chuva-tag">${d.chuva}%</span>` : ""}
          <span style="color:var(--cinza); font-weight:500;">${d.min}°</span>
          <span>${d.max}°</span>
        </div>
      </div>
    `;
  }).join("");

  conteudoEl.innerHTML = `
    <div class="clima-hero-card">
      <div class="clima-hero-topo">
        <div>
          <span class="etiqueta">AGORA NA SUA CIDADE</span>
          <div class="clima-hero-temp">${dadosClimaAtual.tempAtual}°C</div>
          <div class="clima-hero-desc">${infoAtual.desc}</div>
        </div>
        <div class="clima-hero-icone">${renderIcon(infoAtual.icone)}</div>
      </div>
      <div class="clima-dica-bebe">
        <strong>Dica para o bebê:</strong> ${dica}
      </div>
    </div>

    <span class="etiqueta" style="margin-top:4px;">PRÓXIMOS 7 DIAS</span>
    <div class="clima-dias-lista">
      ${diasHtml}
    </div>
  `;
}

const iconesEventos = {
  "Troca de roupa": "fralda",
  "Mamou": "mamadeira",
  "Dormiu": "lua",
  "Soneca": "soneca",
  "Acordou": "sol",
  "Despertou da soneca": "despertar",
  "No ninho": "ninho",
  "No colo": "coracao",
  "Tummy time": "estrela",
  "Quietinho no ninho": "ninho",
  "Xixi": "gota",
  "Cocô": "fralda",
  "Xixi + Cocô": "fraldaDupla",
  "Banho": "banho",
  "Temperatura / Remédio": "termometro",
  "Vitamina / Remédio": "capsula"
};

const opcoesEventosEdicao = [
  "Troca de roupa",
  "Mamou",
  "Dormiu",
  "Acordou",
  "No ninho",
  "No colo",
  "Tummy time",
  "Xixi",
  "Cocô",
  "Xixi + Cocô",
  "Banho",
  "Temperatura / Remédio",
  "Vitamina / Remédio"
];

const opcoesMamaLista = ["Mama Esquerda", "Mama Direita", "Ambas as mamas", "Mamadeira"];
const opcoesLocalSonoLista = ["No colo", "No ninho", "No berço", "No carrinho"];

const parametrosFase = {
  "0-1": { janelaMin: 45, janelaMax: 60, sonecaMedia: 45, mamadaMin: 120, mamadaMax: 180 },
  "1-2": { janelaMin: 60, janelaMax: 90, sonecaMedia: 45, mamadaMin: 150, mamadaMax: 180 },
  "3-4": { janelaMin: 90, janelaMax: 120, sonecaMedia: 50, mamadaMin: 180, mamadaMax: 210 },
  "5-6": { janelaMin: 120, janelaMax: 150, sonecaMedia: 60, mamadaMin: 180, mamadaMax: 240 },
  "7+":  { janelaMin: 150, janelaMax: 210, sonecaMedia: 75, mamadaMin: 210, mamadaMax: 240 }
};

const atividadesPorFase = {
  "0-1": [
    { titulo: "Tummy time no peito", desc: "2 a 3 minutinhos de bruços sobre o seu peito enquanto está acordado e calmo para fortalecer o pescoço." },
    { titulo: "Cartões de alto contraste", desc: "Mostre imagens em preto e branco a cerca de 25 cm do rostinho para estimular o foco visual." },
    { titulo: "Conversa olho no olho", desc: "Fale suavemente bem perto do rosto dele, esperando ele focar na sua boca e expressões." }
  ],
  "1-2": [
    { titulo: "Tummy time no ninho ou tapete", desc: "Deixe-o de bruços por 3 a 5 minutos com um brinquedo ou seu rosto na altura dos olhos dele." },
    { titulo: "Acompanhamento visual lento", desc: "Mova um chocalho colorido devagar de um lado para o outro para ele acompanhar com o olhar." },
    { titulo: "Massagem relaxante nas perninhas", desc: "Movimentos suaves de bicicletinha no ar ajudam na coordenação e aliviam gases." },
    { titulo: "Conversa com pausas", desc: "Quando ele emitir vogais ou sorrir, responda e faça uma pausa para incentivar a troca." }
  ],
  "3-4": [
    { titulo: "Alcançar objetos suspensos", desc: "Ofereça brinquedos leves e fáceis de segurar para estimular a coordenação mão-olho." },
    { titulo: "Exploração de texturas", desc: "Passe paninhos macios, algodão e tecidos diferentes nas mãozinhas e pés." },
    { titulo: "Espelho inquebrável", desc: "Coloque um espelho seguro na frente dele durante o tempo de bruços para despertar curiosidade." }
  ],
  "5-6": [
    { titulo: "Brincadeira de cadê-achou", desc: "Cubra o rosto com um paninho leve e puxe sorrindo para trabalhar a permanência de objeto." },
    { titulo: "Troca de objetos entre as mãos", desc: "Entregue um mordedor em uma mão e ofereça outro para ele aprender a transferir." },
    { titulo: "Leitura de livrinho de pano", desc: "Aponte figuras grandes e nomeie os bichinhos ou cores em voz calma." }
  ],
  "7+": [
    { titulo: "Cesto de tesouros seguros", desc: "Separe objetos domésticos seguros (colher de pau, argola, pote) para ele explorar livremente." },
    { titulo: "Músicas com gestos", desc: "Cante cantigas batendo palmas ou dando tchauzinho para incentivar a imitação." },
    { titulo: "Brincadeira de rolar a bola", desc: "Sentados no chão, role uma bola macia na direção dele e incentive-o a empurrar de volta." }
  ]
};

// ==========================================
// FERIADOS NACIONAIS, ESTADUAIS E MUNICIPAIS
// ==========================================
const feriadosEstaduaisDB = {
  "AC": [{ md: "01-23", nome: "Dia do Evangélico (AC)" }, { md: "06-15", nome: "Aniversário do Acre" }, { md: "09-05", nome: "Dia da Amazônia (AC)" }, { md: "11-17", nome: "Tratado de Petrópolis (AC)" }],
  "AL": [{ md: "06-24", nome: "São João (AL)" }, { md: "06-29", nome: "São Pedro (AL)" }, { md: "09-16", nome: "Emancipação Política de Alagoas" }],
  "AP": [{ md: "03-19", nome: "Dia de São José (AP)" }, { md: "09-13", nome: "Criação do Território Federal (AP)" }],
  "AM": [{ md: "09-05", nome: "Elevação do Amazonas à Província" }],
  "BA": [{ md: "07-02", nome: "Independência da Bahia" }],
  "CE": [{ md: "03-19", nome: "Dia de São José (CE)" }, { md: "03-25", nome: "Data Magna do Ceará" }],
  "DF": [{ md: "04-21", nome: "Fundação de Brasília" }, { md: "11-30", nome: "Dia do Evangélico (DF)" }],
  "ES": [{ md: "10-28", nome: "Dia do Servidor Público (ES)" }],
  "GO": [{ md: "10-24", nome: "Pedra Fundamental de Goiânia" }],
  "MA": [{ md: "07-28", nome: "Adesão do Maranhão à Independência" }],
  "MT": [{ md: "11-20", nome: "Consciência Negra (MT)" }],
  "MS": [{ md: "10-11", nome: "Criação do Estado (MS)" }],
  "MG": [{ md: "04-21", nome: "Data Magna de Minas Gerais" }],
  "PA": [{ md: "08-15", nome: "Adesão do Grão-Pará à Independência" }],
  "PB": [{ md: "08-05", nome: "Fundação do Estado da Paraíba" }],
  "PR": [{ md: "12-19", nome: "Emancipação Política do Paraná" }],
  "PE": [{ md: "03-06", nome: "Revolução Pernambucana (Data Magna)" }, { md: "06-24", nome: "São João (PE)" }],
  "PI": [{ md: "10-19", nome: "Dia do Piauí" }],
  "RJ": [{ md: "04-23", nome: "Dia de São Jorge (RJ)" }, { md: "10-15", nome: "Dia do Comércio (RJ)" }],
  "RN": [{ md: "10-03", nome: "Mártires de Cunhaú e Uruaçu (RN)" }],
  "RS": [{ md: "09-20", nome: "Revolução Farroupilha (RS)" }],
  "RO": [{ md: "01-04", nome: "Criação do Estado de Rondônia" }, { md: "06-18", nome: "Dia do Evangélico (RO)" }],
  "RR": [{ md: "10-05", nome: "Criação de Roraima" }],
  "SC": [{ md: "08-11", nome: "Criação da Capitania de Santa Catarina" }],
  "SP": [{ md: "07-09", nome: "Revolução Constitucionalista (SP)" }],
  "SE": [{ md: "07-08", nome: "Emancipação Política de Sergipe" }],
  "TO": [{ md: "10-05", nome: "Criação do Tocantins" }]
};

const feriadosMunicipaisDB = {
  "SP|sao bernardo do campo": [{ md: "08-20", nome: "Aniversário de São Bernardo do Campo" }],
  "SP|santo andre": [{ md: "04-08", nome: "Aniversário de Santo André" }],
  "SP|sao caetano do sul": [{ md: "07-28", nome: "Aniversário de São Caetano do Sul" }],
  "SP|diadema": [{ md: "12-08", nome: "Aniversário de Diadema / Imaculada Conceição" }],
  "SP|maua": [{ md: "12-08", nome: "Aniversário de Mauá / Imaculada Conceição" }],
  "SP|sao paulo": [{ md: "01-25", nome: "Aniversário de São Paulo" }],
  "SP|guarulhos": [{ md: "12-08", nome: "Aniversário de Guarulhos" }],
  "SP|campinas": [{ md: "07-14", nome: "Aniversário de Campinas" }, { md: "12-08", nome: "Nossa Senhora da Conceição (Campinas)" }],
  "SP|santos": [{ md: "01-26", nome: "Aniversário de Santos" }, { md: "09-08", nome: "Nossa Senhora do Monte Serrat (Santos)" }],
  "SP|osasco": [{ md: "02-19", nome: "Emancipação de Osasco" }, { md: "06-13", nome: "Padroeiro Santo Antônio (Osasco)" }],
  "RJ|rio de janeiro": [{ md: "01-20", nome: "Dia de São Sebastião (Rio de Janeiro)" }],
  "MG|belo horizonte": [{ md: "08-15", nome: "Assunção de Nossa Senhora (BH)" }, { md: "12-08", nome: "Imaculada Conceição (BH)" }],
  "PR|curitiba": [{ md: "09-08", nome: "Nossa Senhora da Luz dos Pinhais (Curitiba)" }],
  "RS|porto alegre": [{ md: "02-02", nome: "Nossa Senhora dos Navegantes (Porto Alegre)" }],
  "BA|salvador": [{ md: "06-24", nome: "São João (Salvador)" }, { md: "12-08", nome: "Nossa Senhora da Conceição da Praia (Salvador)" }],
  "CE|fortaleza": [{ md: "04-13", nome: "Aniversário de Fortaleza" }, { md: "08-15", nome: "Nossa Senhora da Assunção (Fortaleza)" }],
  "PE|recife": [{ md: "07-16", nome: "Nossa Senhora do Carmo (Recife)" }, { md: "12-08", nome: "Nossa Senhora da Conceição (Recife)" }],
  "AM|manaus": [{ md: "10-24", nome: "Aniversário de Manaus" }, { md: "12-08", nome: "Nossa Senhora da Conceição (Manaus)" }]
};

function normalizarTexto(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function calcularDataPascoa(ano) {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(ano, mes - 1, dia, 12, 0, 0);
}

let cacheFeriadosApi = JSON.parse(localStorage.getItem("babyflow-feriados-api-cache") || "{}");

async function sincronizarFeriadosApi(ano, uf, cidade) {
  const chaveCache = `${ano}|${uf}|${normalizarTexto(cidade)}`;
  if (cacheFeriadosApi[chaveCache]) {
    atualizarStatusLocalFeriados();
    return;
  }

  try {
    const resp = await fetch(`https://brasilapi.com.br/api/feriados/v1/${ano}`);
    if (!resp.ok) return;
    const listaApi = await resp.json();
    if (Array.isArray(listaApi)) {
      cacheFeriadosApi[chaveCache] = listaApi.map(item => ({
        data: item.date,
        nome: item.name,
        escopo: "Nacional"
      }));
      localStorage.setItem("babyflow-feriados-api-cache", JSON.stringify(cacheFeriadosApi));
      atualizarStatusLocalFeriados();
      renderizarAgenda();
    }
  } catch {
    // Offline
  }
}

function obterFeriadosDoDia(dataStr) {
  const [anoStr, mesStr, diaStr] = dataStr.split("-");
  const ano = Number(anoStr);
  const md = `${mesStr}-${diaStr}`;
  const uf = (localUsuario.estado || "SP").toUpperCase();
  const cidadeNorm = normalizarTexto(localUsuario.cidade || "");
  const cidadeLabel = (localUsuario.cidade || "").trim();

  const encontrados = [];
  const adicionarUnico = (titulo, escopo) => {
    if (!encontrados.some(f => f.titulo === titulo)) {
      encontrados.push({
        id: `fer-${dataStr}-${escopo}-${titulo}`,
        quem: "feriado",
        escopo,
        titulo,
        hora: "",
        repeticao: "anual",
        obs: `Feriado ${escopo}`,
        automatico: true
      });
    }
  };

  const nacionaisFixos = {
    "01-01": "Confraternização Universal",
    "04-21": "Tiradentes",
    "05-01": "Dia Mundial do Trabalho",
    "09-07": "Independência do Brasil",
    "10-12": "Nossa Senhora Aparecida",
    "11-02": "Finados",
    "11-15": "Proclamação da República",
    "11-20": "Dia Nacional de Zumbi e da Consciência Negra",
    "12-25": "Natal"
  };
  if (nacionaisFixos[md]) adicionarUnico(nacionaisFixos[md], "Nacional");

  const pascoa = calcularDataPascoa(ano);
  const addDias = (base, dias) => {
    const d = new Date(base);
    d.setDate(d.getDate() + dias);
    return dataLocal(d);
  };
  const moveis = {
    [addDias(pascoa, -48)]: "Segunda de Carnaval",
    [addDias(pascoa, -47)]: "Carnaval",
    [addDias(pascoa, -2)]: "Sexta-Feira Santa",
    [dataLocal(pascoa)]: "Páscoa",
    [addDias(pascoa, 60)]: "Corpus Christi"
  };
  if (moveis[dataStr]) adicionarUnico(moveis[dataStr], "Nacional");

  const listaEstado = feriadosEstaduaisDB[uf] || [];
  for (const item of listaEstado) {
    if (item.md === md) adicionarUnico(item.nome, `Estadual (${uf})`);
  }

  if (cidadeNorm) {
    const chaveCidade = `${uf}|${cidadeNorm}`;
    const listaCidade = feriadosMunicipaisDB[chaveCidade] || [];
    for (const item of listaCidade) {
      if (item.md === md) adicionarUnico(item.nome, `Municipal (${cidadeLabel})`);
    }
  }

  const chaveCache = `${ano}|${uf}|${cidadeNorm}`;
  if (Array.isArray(cacheFeriadosApi[chaveCache])) {
    for (const item of cacheFeriadosApi[chaveCache]) {
      if (item.data === dataStr) adicionarUnico(item.nome, item.escopo || "Nacional");
    }
  }

  return encontrados;
}

// ==========================================
// ESTADO GLOBAL DO APLICATIVO
// ==========================================
let registros = JSON.parse(localStorage.getItem("babyflow-registros") || "[]");
let remedios = JSON.parse(localStorage.getItem("babyflow-remedios") || '["Vitamina D"]');
let cronoAtual = JSON.parse(localStorage.getItem("babyflow-crono") || "null");
let perfilBebe = JSON.parse(localStorage.getItem("babyflow-perfil") || '{"nome":"","nascimento":""}');
let localUsuario = JSON.parse(localStorage.getItem("babyflow-local") || '{"estado":"SP","cidade":"São Bernardo do Campo"}');
let compromissos = JSON.parse(localStorage.getItem("babyflow-agenda") || "[]");

const calendarioVacinasBase = [
  { id: "vac-nascer", idade: "Ao nascer", titulo: "BCG + Hepatite B", doses: "Dose única BCG + 1ª dose Hepatite B", aplicada: false, dataAgendada: "", dataAplicada: "", obs: "" },
  { id: "vac-2m", idade: "2 meses", titulo: "Vacinas de 2 meses", doses: "Pentavalente (1ª), VIP/Poliomielite (1ª), Pneumocócica 10 (1ª) e Rotavírus (1ª)", aplicada: false, dataAgendada: "", dataAplicada: "", obs: "" },
  { id: "vac-3m", idade: "3 meses", titulo: "Meningocócica C (1ª dose)", doses: "1ª dose Meningocócica C conjugada", aplicada: false, dataAgendada: "", dataAplicada: "", obs: "" },
  { id: "vac-4m", idade: "4 meses", titulo: "Vacinas de 4 meses", doses: "Pentavalente (2ª), VIP/Poliomielite (2ª), Pneumocócica 10 (2ª) e Rotavírus (2ª)", aplicada: false, dataAgendada: "", dataAplicada: "", obs: "" },
  { id: "vac-5m", idade: "5 meses", titulo: "Meningocócica C (2ª dose)", doses: "2ª dose Meningocócica C conjugada", aplicada: false, dataAgendada: "", dataAplicada: "", obs: "" },
  { id: "vac-6m", idade: "6 meses", titulo: "Vacinas de 6 meses", doses: "Pentavalente (3ª) e VIP/Poliomielite (3ª)", aplicada: false, dataAgendada: "", dataAplicada: "", obs: "" },
  { id: "vac-9m", idade: "9 meses", titulo: "Febre Amarela", doses: "Dose inicial (conforme recomendação local)", aplicada: false, dataAgendada: "", dataAplicada: "", obs: "" },
  { id: "vac-12m", idade: "12 meses", titulo: "Vacinas de 1 ano", doses: "Tríplice Viral (1ª), Pneumocócica 10 (reforço) e Meningocócica C (reforço)", aplicada: false, dataAgendada: "", dataAplicada: "", obs: "" }
];

let consultasSaude = JSON.parse(localStorage.getItem("babyflow-consultas") || "[]");
let vacinasBebe = JSON.parse(localStorage.getItem("babyflow-vacinas") || "null") || calendarioVacinasBase;
let notifDispensadas = JSON.parse(localStorage.getItem("babyflow-notif-dispensadas") || "{}");
let temaAtual = localStorage.getItem("babyflow-tema") || "claro";
let paletaAtual = localStorage.getItem("babyflow-paleta") || "enxoval";
let editandoRegistroId = null;
let editandoConsultaId = null;
let visaoAgendaAtual = "mensal";

hidratarIconesEstaticos();

// ==========================================
// FECHAR AUTOMATICAMENTE SELETOR DE HORÁRIO APÓS MINUTO
// ==========================================
function configurarAutoFecharHorario() {
  const inputHora = document.getElementById("horaManual");
  if (!inputHora) return;

  let horaAnterior = "";
  let minutoAnterior = "";

  inputHora.addEventListener("focus", () => {
    const partes = (inputHora.value || "").split(":");
    horaAnterior = partes[0] || "";
    minutoAnterior = partes[1] || "";
  });

  inputHora.addEventListener("input", () => {
    if (!inputHora.value || !inputHora.value.includes(":")) return;
    const [horaAtual, minutoAtual] = inputHora.value.split(":");

    if (minutoAtual !== undefined && minutoAtual !== "" && minutoAtual !== minutoAnterior) {
      horaAnterior = horaAtual;
      minutoAnterior = minutoAtual;
      setTimeout(() => {
        inputHora.blur();
      }, 60);
    } else {
      horaAnterior = horaAtual;
    }
  });
}

configurarAutoFecharHorario();

// ==========================================
// CONTROLE DE TEMA E PALETAS DE TESTE
// ==========================================
let estampaAtiva = localStorage.getItem("babyflow-estampa") !== "false";

function injetarSeletorPaletasTeste() {
  const pagConfig = document.getElementById("pagina-config");
  if (!pagConfig || document.getElementById("boxTestesPaletas")) return;

  const primeiroCard = pagConfig.querySelector(".card-config");
  if (!primeiroCard) return;

  const boxTeste = document.createElement("div");
  boxTeste.id = "boxTestesPaletas";
  boxTeste.style.marginTop = "6px";
  boxTeste.style.paddingTop = "14px";
  boxTeste.style.borderTop = "1px solid var(--borda-sutil)";

  boxTeste.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px; flex-wrap:wrap;">
      <span class="etiqueta" style="margin:0;">ESTILO VISUAL E PALETA</span>
      <label class="toggle-estampa-label">
        <input type="checkbox" id="checkEstampaOpcional" ${estampaAtiva ? "checked" : ""}>
        <span>Estampa sutil no fundo (10%)</span>
      </label>
    </div>
    <p style="font-size:12px; color:var(--cinza); margin-bottom:10px;">
      Escolha a paleta de cores do aplicativo (sua preferência fica salva automaticamente):
    </p>
    <div class="seletor-paletas-teste">
      <button type="button" class="btn-paleta-teste" data-escolher-paleta="enxoval">
        <div class="amostras-cores">
          <span class="amostra-bolinha" style="background:#F5F1E8;"></span>
          <span class="amostra-bolinha" style="background:#637B8B;"></span>
          <span class="amostra-bolinha" style="background:#B89F74;"></span>
          <span class="amostra-bolinha" style="background:#523D31;"></span>
        </div>
        <strong>1. Enxoval Clássico</strong>
        <small>Fundo #F5F1E8, cartões #EAE4D7, destaques #637B8B e listras verticais finas.</small>
      </button>

      <button type="button" class="btn-paleta-teste" data-escolher-paleta="madrugada">
        <div class="amostras-cores">
          <span class="amostra-bolinha" style="background:#F7F4EF;"></span>
          <span class="amostra-bolinha" style="background:#B8CDE4;"></span>
          <span class="amostra-bolinha" style="background:#334B64;"></span>
          <span class="amostra-bolinha" style="background:#7D5D3F;"></span>
        </div>
        <strong>2. Dia &amp; Madrugada</strong>
        <small>Rotina diurna clara (#B8CDE4), menu/noturno em #334B64 e geometria leve.</small>
      </button>

      <button type="button" class="btn-paleta-teste" data-escolher-paleta="camomila">
        <div class="amostras-cores">
          <span class="amostra-bolinha" style="background:#F6EFE6;"></span>
          <span class="amostra-bolinha" style="background:#F0E4D6;"></span>
          <span class="amostra-bolinha" style="background:#6D96A6;"></span>
          <span class="amostra-bolinha" style="background:#4A3F35;"></span>
        </div>
        <strong>3. Linho &amp; Camomila</strong>
        <small>Calendário #F0E4D6, divisórias #CCBAA5, marcadores #6D96A6 e poá suave.</small>
      </button>
    </div>
  `;

  primeiroCard.appendChild(boxTeste);

  boxTeste.querySelectorAll("[data-escolher-paleta]").forEach(btn => {
    btn.addEventListener("click", () => {
      definirPaleta(btn.dataset.escolherPaleta);
    });
  });

  const checkEstampa = document.getElementById("checkEstampaOpcional");
  if (checkEstampa) {
    checkEstampa.addEventListener("change", () => {
      definirEstampaOpcional(checkEstampa.checked);
    });
  }
}

function definirEstampaOpcional(ativa) {
  estampaAtiva = Boolean(ativa);
  localStorage.setItem("babyflow-estampa", String(estampaAtiva));
  document.body.classList.toggle("sem-estampa", !estampaAtiva);
}

function definirPaleta(novaPaleta) {
  const validas = ["enxoval", "madrugada", "camomila"];
  paletaAtual = validas.includes(novaPaleta) ? novaPaleta : "enxoval";
  localStorage.setItem("babyflow-paleta", paletaAtual);
  document.body.setAttribute("data-paleta", paletaAtual);

  document.querySelectorAll("[data-escolher-paleta]").forEach(btn => {
    btn.classList.toggle("ativo", btn.dataset.escolherPaleta === paletaAtual);
  });

  atualizarMetaThemeColor();
}

function atualizarMetaThemeColor() {
  const metaColor = document.getElementById("metaThemeColor");
  if (!metaColor) return;
  if (temaAtual === "escuro") {
    metaColor.setAttribute("content", "#101720");
  } else if (paletaAtual === "madrugada") {
    metaColor.setAttribute("content", "#F7F4EF");
  } else if (paletaAtual === "camomila") {
    metaColor.setAttribute("content", "#F6EFE6");
  } else {
    metaColor.setAttribute("content", "#F5F1E8");
  }
}

function definirTema(novoTema) {
  temaAtual = novoTema === "escuro" ? "escuro" : "claro";
  localStorage.setItem("babyflow-tema", temaAtual);

  if (temaAtual === "escuro") {
    document.body.classList.add("tema-escuro");
  } else {
    document.body.classList.remove("tema-escuro");
  }

  atualizarMetaThemeColor();

  const iconeSide = document.getElementById("iconeTemaSidebar");
  const textoSide = document.getElementById("textoTemaSidebar");
  const btnMobile = document.getElementById("btnTemaMobile");
  const btnClaro = document.getElementById("btnEscolherClaro");
  const btnEscuro = document.getElementById("btnEscolherEscuro");

  const iconeTema = renderIcon(temaAtual === "escuro" ? "sol" : "lua");
  if (iconeSide) iconeSide.innerHTML = iconeTema;
  if (textoSide) textoSide.textContent = temaAtual === "escuro" ? "Tema Claro" : "Modo Noturno";
  if (btnMobile) btnMobile.innerHTML = iconeTema;

  if (btnClaro && btnEscuro) {
    btnClaro.classList.toggle("ativo", temaAtual === "claro");
    btnEscuro.classList.toggle("ativo", temaAtual === "escuro");
  }
}

function alternarTema() {
  definirTema(temaAtual === "escuro" ? "claro" : "escuro");
}

document.getElementById("btnTemaSidebar").addEventListener("click", alternarTema);
document.getElementById("btnTemaMobile").addEventListener("click", alternarTema);
injetarSeletorPaletasTeste();
definirEstampaOpcional(estampaAtiva);
definirPaleta(paletaAtual);
definirTema(temaAtual);

// ==========================================
// BARRA LATERAL, PAINÉIS (SINO E CLIMA), MODAL E NAVEGAÇÃO
// ==========================================
const sidebar = document.getElementById("sidebar");
const painelNotif = document.getElementById("painelNotificacoes");
const painelClima = document.getElementById("painelClima");
const overlay = document.getElementById("menuOverlay");
const modalEventoBackdrop = document.getElementById("modalEventoBackdrop");

function abrirMenuMobile() {
  fecharNotificacoes(false);
  fecharPainelClima(false);
  sidebar.classList.add("aberta");
  overlay.classList.add("visivel");
}

function fecharMenuMobile() {
  sidebar.classList.remove("aberta");
  if (!painelNotif.classList.contains("aberto") && !painelClima.classList.contains("aberto")) {
    overlay.classList.remove("visivel");
  }
}

function abrirNotificacoes() {
  sidebar.classList.remove("aberta");
  fecharPainelClima(false);
  painelNotif.classList.add("aberto");
  painelNotif.setAttribute("aria-hidden", "false");
  overlay.classList.add("visivel");
}

function fecharNotificacoes(esconderOverlay = true) {
  painelNotif.classList.remove("aberto");
  painelNotif.setAttribute("aria-hidden", "true");
  if (esconderOverlay && !sidebar.classList.contains("aberta") && !painelClima.classList.contains("aberto")) {
    overlay.classList.remove("visivel");
  }
}

function abrirPainelClima() {
  sidebar.classList.remove("aberta");
  fecharNotificacoes(false);
  sincronizarClimaLocal();
  painelClima.classList.add("aberto");
  painelClima.setAttribute("aria-hidden", "false");
  overlay.classList.add("visivel");
}

function fecharPainelClima(esconderOverlay = true) {
  painelClima.classList.remove("aberto");
  painelClima.setAttribute("aria-hidden", "true");
  if (esconderOverlay && !sidebar.classList.contains("aberta") && !painelNotif.classList.contains("aberto")) {
    overlay.classList.remove("visivel");
  }
}

function abrirModalEvento(dataPredefinida = null) {
  if (dataPredefinida) {
    diaAgendaSelecionado = dataPredefinida;
    document.getElementById("agData").value = dataPredefinida;
  } else {
    document.getElementById("agData").value = diaAgendaSelecionado;
  }
  modalEventoBackdrop.style.display = "flex";
  setTimeout(() => document.getElementById("agTitulo").focus(), 50);
}

function fecharModalEvento() {
  modalEventoBackdrop.style.display = "none";
}

document.getElementById("btnAbrirModalEvento").addEventListener("click", () => abrirModalEvento());
document.getElementById("btnFecharModalEvento").addEventListener("click", fecharModalEvento);
document.getElementById("btnCancelarModalEvento").addEventListener("click", fecharModalEvento);
modalEventoBackdrop.addEventListener("click", (e) => {
  if (e.target === modalEventoBackdrop) fecharModalEvento();
});

document.getElementById("btnAbrirMenu").addEventListener("click", abrirMenuMobile);
document.getElementById("btnFecharMenu").addEventListener("click", fecharMenuMobile);
document.getElementById("btnSinoDesktop").addEventListener("click", abrirNotificacoes);
document.getElementById("btnSinoMobile").addEventListener("click", abrirNotificacoes);
document.getElementById("btnFecharNotif").addEventListener("click", () => fecharNotificacoes(true));

document.getElementById("btnClimaDesktop").addEventListener("click", abrirPainelClima);
document.getElementById("btnClimaMobile").addEventListener("click", abrirPainelClima);
document.getElementById("btnFecharClima").addEventListener("click", () => fecharPainelClima(true));

overlay.addEventListener("click", () => {
  sidebar.classList.remove("aberta");
  fecharNotificacoes(false);
  fecharPainelClima(true);
});

function navegarPara(nomePagina) {
  document.querySelectorAll(".pagina").forEach(p => p.classList.remove("ativa"));
  document.querySelectorAll(".menu-item[data-pagina]").forEach(b => b.classList.remove("ativo"));

  const alvoPagina = document.getElementById(`pagina-${nomePagina}`);
  const alvoBotao = document.querySelector(`.menu-item[data-pagina="${nomePagina}"]`);
  const mainContainer = document.getElementById("mainAppContainer");

  if (alvoPagina) alvoPagina.classList.add("ativa");
  if (alvoBotao) alvoBotao.classList.add("ativo");

  if (mainContainer) {
    mainContainer.classList.toggle("modo-dashboard-largo", nomePagina === "agenda");
  }

  sidebar.classList.remove("aberta");
  fecharNotificacoes(false);
  fecharPainelClima(true);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".menu-item[data-pagina]").forEach(btn => {
  btn.addEventListener("click", () => {
    navegarPara(btn.dataset.pagina);
  });
});

// ==========================================
// CONFIGURAÇÕES, LOCALIZAÇÃO E PERFIL DO BEBÊ
// ==========================================
const selectFase = document.getElementById("faseBebe");
const inputNomeBebe = document.getElementById("inputNomeBebe");
const inputNascimentoBebe = document.getElementById("inputNascimentoBebe");
const inputEstado = document.getElementById("inputEstado");
const inputCidade = document.getElementById("inputCidade");

inputNomeBebe.value = perfilBebe.nome || "";
inputNascimentoBebe.value = perfilBebe.nascimento || "";

inputEstado.value = localUsuario.estado || "SP";
inputCidade.value = localUsuario.cidade || "";

const faseSalva = localStorage.getItem("babyflow-fase");
if (faseSalva && parametrosFase[faseSalva]) {
  selectFase.value = faseSalva;
}

function atualizarStatusLocalFeriados() {
  const uf = localUsuario.estado || "SP";
  const cid = (localUsuario.cidade || "").trim();
  const textoLocal = cid ? `${cid} - ${uf}` : uf;

  const statusEl = document.getElementById("statusFeriadosLocal");
  if (statusEl) {
    statusEl.textContent = `Feriados e clima ativos para: ${textoLocal}.`;
  }

  const subAgenda = document.getElementById("subtituloAgendaLocal");
  if (subAgenda) {
    subAgenda.textContent = `Consultas, vacinas, mesversários, clima e feriados de ${textoLocal}.`;
  }

  const labelFiltro = document.getElementById("labelFiltroFeriados");
  if (labelFiltro) {
    labelFiltro.textContent = cid ? `Feriados (${cid}/${uf} e Nacional)` : `Feriados (${uf} e Nacional)`;
  }
}

inputEstado.addEventListener("change", () => {
  localUsuario.estado = inputEstado.value;
  salvar();
  atualizarStatusLocalFeriados();
  sincronizarFeriadosApi(new Date().getFullYear(), localUsuario.estado, localUsuario.cidade);
  sincronizarClimaLocal(true);
  atualizarTela();
});

inputCidade.addEventListener("input", () => {
  localUsuario.cidade = inputCidade.value;
  salvar();
  atualizarStatusLocalFeriados();
  atualizarTela();
});

inputCidade.addEventListener("change", () => {
  sincronizarFeriadosApi(new Date().getFullYear(), localUsuario.estado, localUsuario.cidade);
  sincronizarClimaLocal(true);
});

function calcularFasePorNascimento(dataNascStr) {
  if (!dataNascStr) return null;
  const nasc = new Date(dataNascStr + "T12:00:00");
  const dias = Math.floor((Date.now() - nasc.getTime()) / 86400000);
  if (dias < 0) return null;
  const meses = dias / 30.4;
  if (meses < 1) return "0-1";
  if (meses < 3) return "1-2";
  if (meses < 5) return "3-4";
  if (meses < 7) return "5-6";
  return "7+";
}

inputNomeBebe.addEventListener("input", () => {
  perfilBebe.nome = inputNomeBebe.value.trim();
  salvar();
  atualizarTela();
});

inputNascimentoBebe.addEventListener("change", () => {
  perfilBebe.nascimento = inputNascimentoBebe.value;
  const faseAuto = calcularFasePorNascimento(perfilBebe.nascimento);
  if (faseAuto) {
    selectFase.value = faseAuto;
    localStorage.setItem("babyflow-fase", faseAuto);
  }
  salvar();
  atualizarTela();
});

selectFase.addEventListener("change", () => {
  localStorage.setItem("babyflow-fase", selectFase.value);
  atualizarTela();
});

function dataLocal(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

let dataSelecionada = dataLocal(new Date());
let diaAgendaSelecionado = dataLocal(new Date());
let mesCalendarioAtual = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

document.getElementById("agData").value = diaAgendaSelecionado;

function salvar() {
  localStorage.setItem("babyflow-registros", JSON.stringify(registros));
  localStorage.setItem("babyflow-remedios", JSON.stringify(remedios));
  localStorage.setItem("babyflow-crono", JSON.stringify(cronoAtual));
  localStorage.setItem("babyflow-perfil", JSON.stringify(perfilBebe));
  localStorage.setItem("babyflow-local", JSON.stringify(localUsuario));
  localStorage.setItem("babyflow-agenda", JSON.stringify(compromissos));
  localStorage.setItem("babyflow-consultas", JSON.stringify(consultasSaude));
  localStorage.setItem("babyflow-vacinas", JSON.stringify(vacinasBebe));
  localStorage.setItem("babyflow-notif-dispensadas", JSON.stringify(notifDispensadas));
}

function formatarHora(data) {
  return data.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function formatarDuracao(minutos) {
  if (minutos < 1) return "menos de 1 min";
  const h = Math.floor(minutos / 60);
  const m = Math.round(minutos % 60);
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}min`;
}

function somarMinutos(timestamp, minutos) {
  return new Date(timestamp + minutos * 60000);
}

function parseDataLocal(strData) {
  const [ano, mes, dia] = strData.split("-").map(Number);
  return new Date(ano, mes - 1, dia, 12, 0, 0);
}

function ehHorarioNoturno(dataObj) {
  const h = dataObj.getHours();
  return h >= 19 || h < 6;
}

// ==========================================
// CENTRAL DE NOTIFICAÇÕES INTELIGENTES (SINO)
// ==========================================
function gerarNotificacoesDoDia(registrosHoje) {
  const hoje = new Date();
  const hojeStr = dataLocal(hoje);
  const ontem = new Date(hoje);
  ontem.setDate(ontem.getDate() - 1);
  const ontemStr = dataLocal(ontem);
  const amanha = new Date(hoje);
  amanha.setDate(amanha.getDate() + 1);
  const amanhaStr = dataLocal(amanha);

  const lista = [];
  const nomeBebe = perfilBebe.nome || "o bebê";
  const padroes = calcularPadroesCalibradosBebe();
  const metricasHoje = calcularMetricasDia(hojeStr);

  // 1. Vitaminas pendentes
  const pendentesVitamina = remedios.filter(nome =>
    !registrosHoje.some(r => r.evento === "Vitamina / Remédio" && r.remedioNome === nome)
  );
  if (pendentesVitamina.length > 0) {
    lista.push({
      id: `vit-${hojeStr}-${pendentesVitamina.join("-")}`,
      tipo: "alerta",
      tag: "CUIDADO DIÁRIO",
      icone: "capsula",
      titulo: pendentesVitamina.length === 1
        ? `Lembrete: ${pendentesVitamina[0]}`
        : `${pendentesVitamina.length} vitaminas pendentes hoje`,
      texto: `Ainda não foi registrado hoje: ${pendentesVitamina.join(", ")}.`,
      acaoLabel: "Ir para Rotina",
      acaoPagina: "rotina"
    });
  }

  // 2. Compromissos e feriados de hoje, amanhã e pós-vacina
  const evHoje = obterEventosDoDiaAgenda(hojeStr, false);
  const evAmanha = obterEventosDoDiaAgenda(amanhaStr, false);
  const evOntem = obterEventosDoDiaAgenda(ontemStr, false);

  for (const ev of evHoje) {
    if (ev.quem === "feriado") {
      lista.push({
        id: `fer-hoje-${hojeStr}-${ev.id}`,
        tipo: "evento",
        tag: ev.obs.toUpperCase(),
        icone: "bandeira",
        titulo: `Hoje é ${ev.titulo}`,
        texto: "Fique atenta aos horários de funcionamento de farmácias, clínicas e postos de saúde hoje.",
        acaoLabel: "Ver calendário",
        acaoPagina: "agenda"
      });
      continue;
    }

    const ehVacinaOuConsulta = /vacina|pediatra|exame|médic/i.test(ev.titulo);
    lista.push({
      id: `ev-hoje-${hojeStr}-${ev.id}`,
      tipo: ehVacinaOuConsulta ? "alerta" : "evento",
      tag: ehVacinaOuConsulta ? "ATENÇÃO ESPECIAL HOJE" : "COMPROMISSO HOJE",
      icone: ehVacinaOuConsulta ? "alerta" : "calendario",
      titulo: `${ev.titulo}${ev.hora ? ` às ${ev.hora}` : ""}`,
      texto: ehVacinaOuConsulta
        ? `Dia de atenção redobrada com ${nomeBebe}. Separe documentos/carteirinha e observe conforto e temperatura.`
        : (ev.obs || "Compromisso agendado para hoje."),
      acaoLabel: "Ver agenda",
      acaoPagina: "agenda"
    });
  }

  const teveVacinaOntem = evOntem.find(ev => /vacina/i.test(ev.titulo));
  if (teveVacinaOntem) {
    lista.push({
      id: `pos-vacina-${hojeStr}-${teveVacinaOntem.id}`,
      tipo: "alerta",
      tag: "PÓS-VACINA",
      icone: "termometro",
      titulo: `Observar ${nomeBebe} após ${teveVacinaOntem.titulo}`,
      texto: "Nas 24h–48h após a vacina, vale acompanhar temperatura, sonolência ou irritabilidade e oferecer mais colo.",
      acaoLabel: "Registrar temp.",
      acaoPagina: "rotina"
    });
  }

  for (const ev of evAmanha) {
    lista.push({
      id: `ev-amanha-${hojeStr}-${ev.id}`,
      tipo: "evento",
      tag: ev.quem === "feriado" ? `AMANHÃ • ${ev.obs.toUpperCase()}` : "AMANHÃ NA AGENDA",
      icone: ev.quem === "feriado" ? "bandeira" : "calendario",
      titulo: `${ev.titulo}${ev.hora ? ` às ${ev.hora}` : ""}`,
      texto: ev.quem === "feriado"
        ? "Amanhã é feriado na sua região — antecipe compras de fraldas ou itens da farmácia se precisar."
        : (ev.obs ? `Lembrete antecipado: ${ev.obs}` : "Deixe tudo preparado para amanhã."),
      acaoLabel: "Abrir agenda",
      acaoPagina: "agenda"
    });
  }

  // 3. Janela de sono calibrada pelo padrão real do bebê
  if (registrosHoje.length > 0) {
    const agora = Date.now();
    const janelaMinRef = padroes.janelaCalibradaMin;
    const janelaMaxRef = padroes.janelaCalibradaMax;
    const ordenados = [...registrosHoje].sort((a, b) => (a.timestamp || a.id) - (b.timestamp || b.id));
    const ultimoSono = [...ordenados].reverse().find(r => ehEventoDormir(r.evento) || ehEventoDespertar(r.evento));

    if (!ultimoSono || !ehEventoDormir(ultimoSono.evento)) {
      const refAcordado = ultimoSono && ehEventoDespertar(ultimoSono.evento) ? ultimoSono : ordenados[0];
      const acordadoHa = Math.round((agora - (refAcordado.timestamp || refAcordado.id)) / 60000);

      if (acordadoHa > janelaMaxRef) {
        lista.push({
          id: `sono-vencido-${hojeStr}-${refAcordado.id}`,
          tipo: "alerta",
          tag: padroes.calibradoSono ? "RITMO CALIBRADO • SONO" : "JANELA DE SONO",
          icone: "soneca",
          titulo: `Acordado há ${formatarDuracao(acordadoHa)}`,
          texto: padroes.calibradoSono
            ? `Pelo padrão real de ${nomeBebe} (média de ${formatarDuracao(padroes.mediaJanelaMin)} acordado), já passou da hora ideal de descansar.`
            : `Já passou da janela ideal (${janelaMaxRef} min). Vale iniciar um ambiente calmo para evitar efeito vulcão.`
        });
      } else if (acordadoHa >= janelaMinRef) {
        lista.push({
          id: `sono-ideal-${hojeStr}-${refAcordado.id}`,
          tipo: "sugestao",
          tag: padroes.calibradoSono ? "JANELA CALIBRADA ABERTA" : "JANELA DE SONO ABERTA",
          icone: "soneca",
          titulo: `Momento ideal para soneca (${formatarDuracao(acordadoHa)} acordado)`,
          texto: `Observe sinais de sono de ${nomeBebe} e reduza estímulos agora.`
        });
      }
    }
  }

  // 4. Equilíbrio entre Sono Diurno e Noturno
  const horaAtual = hoje.getHours();
  if (metricasHoje.sonoDiurnoMin >= 270 && horaAtual >= 14 && horaAtual <= 18) {
    lista.push({
      id: `sono-diurno-alto-${hojeStr}`,
      tipo: "sugestao",
      tag: "EQUILÍBRIO DIA X NOITE",
      icone: "sol",
      titulo: `${nomeBebe} já dormiu ${formatarDuracao(metricasHoje.sonoDiurnoMin)} de dia`,
      texto: "Sonecas diurnas muito longas podem tirar pressão de sono da noite. Evite sonecas após as 18h para proteger o sono noturno."
    });
  } else if (metricasHoje.sonoDiurnoMin > 0 && metricasHoje.sonoDiurnoMin < 90 && horaAtual >= 17 && horaAtual <= 19) {
    lista.push({
      id: `sono-diurno-baixo-${hojeStr}`,
      tipo: "sugestao",
      tag: "EQUILÍBRIO DIA X NOITE",
      icone: "lua",
      titulo: `Dia com pouco sono diurno (${formatarDuracao(metricasHoje.sonoDiurnoMin)})`,
      texto: `Como ${nomeBebe} dormiu pouco durante o dia, antecipar o ritual noturno em 20–30 min hoje ajuda a evitar cansaço acumulado.`
    });
  }

  // 5. Ritmo calibrado de mamadas
  if (padroes.calibradoMamada && registrosHoje.length > 0) {
    const ordenados = [...registrosHoje].sort((a, b) => (a.timestamp || a.id) - (b.timestamp || b.id));
    const ultimaMamada = [...ordenados].reverse().find(r => r.evento === "Mamou");
    if (ultimaMamada) {
      const minDesdeMamada = Math.round((Date.now() - (ultimaMamada.timestamp || ultimaMamada.id)) / 60000);
      if (minDesdeMamada >= padroes.mediaIntervaloMamadaMin - 10) {
        lista.push({
          id: `mamada-ritmo-${hojeStr}-${ultimaMamada.id}`,
          tipo: "sugestao",
          tag: "RITMO ALIMENTAR CALIBRADO",
          icone: "mamadeira",
          titulo: `Última mamada há ${formatarDuracao(minDesdeMamada)}`,
          texto: `Nos últimos dias, ${nomeBebe} costuma mamar a cada ${formatarDuracao(padroes.mediaIntervaloMamadaMin)}. Fique atenta aos sinais de fome.`
        });
      }
    }
  }

  // 6. Notificações baseadas nas atividades e humor registrados hoje (Tummy time / Ninho / Colo)
  const atividadesHoje = registrosHoje.filter(r =>
    r.evento === "Tummy time" || r.evento === "No ninho" || r.evento === "No colo"
  );
  const ultimoTummyIrritado = [...atividadesHoje].reverse().find(r =>
    r.evento === "Tummy time" && /irritado|cansado/i.test(r.obs || "")
  );
  const fezTummyHoje = atividadesHoje.some(r => r.evento === "Tummy time");

  if (ultimoTummyIrritado) {
    lista.push({
      id: `tummy-irritado-${hojeStr}-${ultimoTummyIrritado.id}`,
      tipo: "sugestao",
      tag: "ACOMPANHAMENTO DO DIA",
      icone: "coracao",
      titulo: `${nomeBebe} cansou no Tummy time`,
      texto: "Tudo bem parar quando ele irrita! O exercício cansa rápido; ofereça colo calmo ou verifique se já está perto da janela de sono."
    });
  } else if (!fezTummyHoje && horaAtual >= 9 && horaAtual <= 17 && registrosHoje.length > 0) {
    lista.push({
      id: `lembrete-tummy-${hojeStr}`,
      tipo: "sugestao",
      tag: "ESTÍMULO DO DIA",
      icone: "estrela",
      titulo: `Ainda sem Tummy time registrado hoje`,
      texto: `Aproveite os primeiros 15 minutos após ${nomeBebe} acordar e mamar (quando está mais disposto) para 2 a 5 min de bruços.`
    });
  }

  // 7. Troca de fralda
  if (registrosHoje.length > 0 && horaAtual >= 7 && horaAtual <= 22) {
    const ordenados = [...registrosHoje].sort((a, b) => (a.timestamp || a.id) - (b.timestamp || b.id));
    const ultimaFralda = [...ordenados].reverse().find(r =>
      r.evento === "Xixi" || r.evento === "Cocô" || r.evento === "Xixi + Cocô"
    );
    const refFralda = ultimaFralda || ordenados[0];
    const minSemFralda = (Date.now() - (refFralda.timestamp || refFralda.id)) / 60000;

    if (minSemFralda >= 210) {
      lista.push({
        id: `fralda-alerta-${hojeStr}-${refFralda.id}`,
        tipo: "alerta",
        tag: "TROCA DE FRALDA",
        icone: "fralda",
        titulo: ultimaFralda
          ? `Última fralda há ${formatarDuracao(minSemFralda)}`
          : "Nenhuma troca de fralda registrada hoje",
        texto: `Vale verificar se ${nomeBebe} precisa de uma troca agora para evitar assaduras ou desconforto no sono.`
      });
    }
  }

  // 8. Ritual noturno / banho
  const teveBanhoHoje = registrosHoje.some(r => r.evento === "Banho");
  if (!teveBanhoHoje && (horaAtual > 18 || (horaAtual === 18 && hoje.getMinutes() >= 30)) && horaAtual <= 21) {
    lista.push({
      id: `banho-ritual-${hojeStr}`,
      tipo: "sugestao",
      tag: "RITUAL NOTURNO",
      icone: "banho",
      titulo: `Hora ideal para o banho relaxante de ${nomeBebe}`,
      texto: padroes.melhorHorarioNoturno
        ? `Nos últimos dias, o sono noturno dele rende melhor dormindo por volta das ${padroes.melhorHorarioNoturno}.`
        : "Um banho morno agora ajuda a sinalizar que a noite chegou e favorece um primeiro bloco de sono mais longo."
    });
  }

  // 9. Sugestão de atividade da fase
  const faseAtual = selectFase.value;
  const bancoAtividades = atividadesPorFase[faseAtual] || atividadesPorFase["1-2"];
  const diaDoAno = Math.floor((hoje - new Date(hoje.getFullYear(), 0, 0)) / 86400000);
  const sugestaoDia = bancoAtividades[diaDoAno % bancoAtividades.length];

  lista.push({
    id: `atividade-${hojeStr}-${faseAtual}`,
    tipo: "sugestao",
    tag: "SUGESTÃO DE ATIVIDADE HOJE",
    icone: "estrela",
    titulo: sugestaoDia.titulo,
    texto: sugestaoDia.desc
  });

  return lista;
}

function dispensarNotificacao(id) {
  const hojeStr = dataLocal(new Date());
  if (!notifDispensadas[hojeStr]) notifDispensadas[hojeStr] = [];
  if (!notifDispensadas[hojeStr].includes(id)) {
    notifDispensadas[hojeStr].push(id);
  }
  salvar();
  atualizarNotificacoes(registros.filter(r => r.data === hojeStr));
}

document.getElementById("btnRestaurarNotif").addEventListener("click", () => {
  const hojeStr = dataLocal(new Date());
  delete notifDispensadas[hojeStr];
  salvar();
  atualizarNotificacoes(registros.filter(r => r.data === hojeStr));
});

function atualizarNotificacoes(registrosHoje) {
  const hojeStr = dataLocal(new Date());
  const todas = gerarNotificacoesDoDia(registrosHoje);
  const ocultasHoje = notifDispensadas[hojeStr] || [];
  const ativas = todas.filter(n => !ocultasHoje.includes(n.id));

  const badgeDesk = document.getElementById("badgeSinoDesktop");
  const badgeMob = document.getElementById("badgeSinoMobile");
  const badgeAgenda = document.getElementById("badgeSinoAgenda");
  const qtd = ativas.length;

  [badgeDesk, badgeMob, badgeAgenda].forEach(badge => {
    if (!badge) return;
    if (qtd > 0) {
      badge.style.display = "grid";
      badge.textContent = qtd > 9 ? "9+" : String(qtd);
    } else {
      badge.style.display = "none";
    }
  });

  const resumoEl = document.getElementById("notifResumoQtd");
  const btnRestaurar = document.getElementById("btnRestaurarNotif");
  const listaEl = document.getElementById("listaNotificacoes");

  if (resumoEl) {
    resumoEl.textContent = qtd === 0
      ? "Tudo em dia por aqui!"
      : `${qtd} ${qtd === 1 ? "aviso ativo" : "avisos ativos"} para hoje`;
  }

  if (btnRestaurar) {
    btnRestaurar.style.display = ocultasHoje.length > 0 ? "inline-block" : "none";
  }

  if (!listaEl) return;

  if (ativas.length === 0) {
    listaEl.innerHTML = `
      <div class="vazio">
        <span class="vazio-ico">${renderIcon("check")}</span>
        <p>Nenhum aviso pendente agora. Você está em dia com a rotina!</p>
      </div>
    `;
    return;
  }

  listaEl.innerHTML = ativas.map(item => {
    const classeTipo = item.tipo === "alerta"
      ? "destaque-alerta"
      : (item.tipo === "evento" ? "destaque-evento" : "");
    const idEscapado = item.id.replace(/'/g, "\\'");

    return `
      <div class="notif-item ${classeTipo}">
        <div class="notif-ico">${renderIcon(item.icone)}</div>
        <div class="notif-conteudo">
          <span class="notif-tag">${item.tag}</span>
          <strong>${item.titulo}</strong>
          <p>${item.texto}</p>
          <div class="notif-rodape-acoes">
            ${item.acaoLabel ? `<button type="button" class="btn-notif-acao" onclick="navegarPara('${item.acaoPagina}')">${item.acaoLabel}</button>` : ""}
            <button type="button" class="btn-notif-dispensar" onclick="dispensarNotificacao('${idEscapado}')">Dispensar</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ==========================================
// AGENDA E CALENDÁRIO (DASHBOARD 2 COLUNAS)
// ==========================================
function obterFiltrosAtivos() {
  return {
    bebe: document.getElementById("filtroBebe")?.checked ?? true,
    mamae: document.getElementById("filtroMamae")?.checked ?? true,
    mesv: document.getElementById("filtroMesversario")?.checked ?? true,
    feriado: document.getElementById("filtroFeriados")?.checked ?? true
  };
}

["filtroBebe", "filtroMamae", "filtroMesversario", "filtroFeriados"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("change", renderizarAgenda);
});

function obterEventosDoDiaAgenda(dataStr, aplicarFiltros = true) {
  const alvo = parseDataLocal(dataStr);
  const lista = [];
  const filtros = aplicarFiltros ? obterFiltrosAtivos() : { bebe: true, mamae: true, mesv: true, feriado: true };

  if (filtros.mesv && perfilBebe.nascimento) {
    const nasc = parseDataLocal(perfilBebe.nascimento);
    if (alvo >= nasc && alvo.getDate() === nasc.getDate()) {
      const meses = (alvo.getFullYear() - nasc.getFullYear()) * 12 + (alvo.getMonth() - nasc.getMonth());
      const nome = perfilBebe.nome || "do bebê";
      if (meses > 0 && meses < 12) {
        lista.push({
          id: `mesv-${meses}`,
          quem: "mesv",
          titulo: `Mesversário ${nome} (${meses} ${meses === 1 ? "mês" : "meses"})`,
          hora: "",
          repeticao: "mensal",
          obs: "Calculado pela data de nascimento",
          automatico: true
        });
      } else if (meses >= 12 && meses % 12 === 0) {
        const anos = meses / 12;
        lista.push({
          id: `aniv-${anos}`,
          quem: "mesv",
          titulo: `Aniversário ${nome} (${anos} ${anos === 1 ? "ano" : "anos"})`,
          hora: "",
          repeticao: "anual",
          obs: "Calculado pela data de nascimento",
          automatico: true
        });
      }
    }
  }

  if (filtros.feriado) {
    const feriadosDia = obterFeriadosDoDia(dataStr);
    lista.push(...feriadosDia);
  }

  for (const item of compromissos) {
    if (item.quem === "bebe" && !filtros.bebe) continue;
    if (item.quem === "mamae" && !filtros.mamae) continue;

    const inicio = parseDataLocal(item.data);
    if (alvo < inicio) continue;

    let acontece = false;
    if (item.repeticao === "unico") {
      acontece = item.data === dataStr;
    } else if (item.repeticao === "semanal") {
      acontece = alvo.getDay() === inicio.getDay();
    } else if (item.repeticao === "mensal") {
      acontece = alvo.getDate() === inicio.getDate();
    } else if (item.repeticao === "anual") {
      acontece = alvo.getDate() === inicio.getDate() && alvo.getMonth() === inicio.getMonth();
    }

    if (acontece) lista.push(item);
  }

  return lista.sort((a, b) => (a.hora || "99:99").localeCompare(b.hora || "99:99"));
}

function atualizarCardDestaqueAgenda() {
  const tituloEl = document.getElementById("destaqueAgendaTitulo");
  const horaEl = document.getElementById("destaqueAgendaHora");
  if (!tituloEl || !horaEl) return;

  const hoje = new Date();
  for (let i = 0; i <= 14; i++) {
    const d = new Date(hoje);
    d.setDate(d.getDate() + i);
    const dStr = dataLocal(d);
    const evs = obterEventosDoDiaAgenda(dStr, false);
    if (evs.length > 0) {
      const primeiro = evs[0];
      const labelDia = i === 0 ? "Hoje" : (i === 1 ? "Amanhã" : d.toLocaleDateString("pt-BR", { day: "numeric", month: "short" }));
      tituloEl.textContent = primeiro.titulo;
      horaEl.textContent = `${labelDia}${primeiro.hora ? ` • às ${primeiro.hora}` : ""}${primeiro.obs ? ` (${primeiro.obs})` : ""}`;
      return;
    }
  }

  tituloEl.textContent = "Agenda livre nos próximos dias";
  horaEl.textContent = "Toque em + Criar evento ou no + de qualquer dia para agendar.";
}

function renderizarMiniCalendario() {
  const ano = mesCalendarioAtual.getFullYear();
  const mes = mesCalendarioAtual.getMonth();
  const hojeStr = dataLocal(new Date());

  const miniMesEl = document.getElementById("miniCalMesAno");
  if (miniMesEl) {
    miniMesEl.textContent = mesCalendarioAtual.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  }

  const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
  const totalDiasMes = new Date(ano, mes + 1, 0).getDate();
  const grade = document.getElementById("miniCalGradeDias");
  if (!grade) return;

  let html = "";
  for (let i = 0; i < primeiroDiaSemana; i++) {
    html += `<div class="mini-dia vazio"></div>`;
  }

  for (let dia = 1; dia <= totalDiasMes; dia++) {
    const dataAtual = new Date(ano, mes, dia, 12, 0, 0);
    const dataStr = dataLocal(dataAtual);
    const eventosDia = obterEventosDoDiaAgenda(dataStr, true);

    const classes = ["mini-dia"];
    if (dataStr === hojeStr) classes.push("hoje");
    if (dataStr === diaAgendaSelecionado) classes.push("selecionado");
    if (eventosDia.length > 0) classes.push("tem-evento");

    html += `
      <button type="button" class="${classes.join(" ")}" onclick="selecionarDiaAgenda('${dataStr}')">
        ${dia}
      </button>
    `;
  }

  grade.innerHTML = html;
}

function renderizarVisaoMensalGrande() {
  const ano = mesCalendarioAtual.getFullYear();
  const mes = mesCalendarioAtual.getMonth();
  const hojeStr = dataLocal(new Date());

  const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
  const totalDiasMes = new Date(ano, mes + 1, 0).getDate();

  let html = `
    <div class="cal-mensal-semana">
      <span>Dom</span><span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span><span>Sáb</span>
    </div>
    <div class="cal-mensal-grade">
  `;

  for (let i = 0; i < primeiroDiaSemana; i++) {
    html += `<div class="cal-celula-grande vazio"></div>`;
  }

  for (let dia = 1; dia <= totalDiasMes; dia++) {
    const dataAtual = new Date(ano, mes, dia, 12, 0, 0);
    const dataStr = dataLocal(dataAtual);
    const eventosDia = obterEventosDoDiaAgenda(dataStr, true);
    const prevClima = dadosClimaAtual?.porData?.[dataStr];

    const classes = ["cal-celula-grande"];
    if (dataStr === hojeStr) classes.push("hoje");
    if (dataStr === diaAgendaSelecionado) classes.push("selecionado");

    const climaBadge = prevClima
      ? `<span class="cal-dia-clima" title="Máx ${prevClima.max}° • Chuva ${prevClima.chuva}%">${renderIcon(interpretarCodigoClima(prevClima.code).icone)}${prevClima.max}°</span>`
      : "";

    const pilulasHtml = eventosDia.slice(0, 3).map(ev => {
      const classePilula = ev.quem === "feriado"
        ? "pilula-feriado"
        : (ev.quem === "mesv" ? "pilula-mesv" : (ev.quem === "mamae" ? "pilula-mamae" : "pilula-bebe"));
      return `<div class="cal-pilula ${classePilula}" title="${escaparHtmlAttr(ev.titulo)}">${ev.hora ? ev.hora + " " : ""}${ev.titulo}</div>`;
    }).join("");

    const extraMais = eventosDia.length > 3
      ? `<small style="font-size:10px; color:var(--cinza); padding-left:3px;">+${eventosDia.length - 3} mais</small>`
      : "";

    html += `
      <div class="${classes.join(" ")}" onclick="selecionarDiaAgenda('${dataStr}')">
        <div class="cal-celula-topo">
          <span class="cal-num-dia">${dia}</span>
          ${climaBadge}
          <button type="button" class="btn-add-dia-canto" title="Adicionar evento neste dia" onclick="event.stopPropagation(); abrirModalEvento('${dataStr}')">+</button>
        </div>
        <div class="cal-pilulas-lista">
          ${pilulasHtml}
          ${extraMais}
        </div>
      </div>
    `;
  }

  html += `</div>`;
  return html;
}

function renderizarVisaoSemanal() {
  const base = parseDataLocal(diaAgendaSelecionado);
  const inicioSemana = new Date(base);
  inicioSemana.setDate(base.getDate() - base.getDay());

  let html = `<div class="semana-grade">`;

  for (let i = 0; i < 7; i++) {
    const d = new Date(inicioSemana);
    d.setDate(inicioSemana.getDate() + i);
    const dStr = dataLocal(d);
    const eventosDia = obterEventosDoDiaAgenda(dStr, true);
    const prevClima = dadosClimaAtual?.porData?.[dStr];
    const nomeSemana = d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");

    html += `
      <div class="semana-coluna ${dStr === diaAgendaSelecionado ? "selecionado" : ""}" onclick="selecionarDiaAgenda('${dStr}')">
        <div class="semana-col-topo">
          <div>
            <small>${nomeSemana}${prevClima ? ` • ${prevClima.max}°` : ""}</small>
            <strong>${d.getDate()}</strong>
          </div>
          <button type="button" class="btn-add-dia-canto" title="Adicionar neste dia" onclick="event.stopPropagation(); abrirModalEvento('${dStr}')">+</button>
        </div>
        <div class="semana-eventos-lista">
          ${eventosDia.length === 0 ? `<small style="color:var(--cinza); font-size:11px; margin-top:6px;">Sem eventos</small>` : ""}
          ${eventosDia.map(ev => {
            const classeBloco = ev.quem === "feriado"
              ? "bloco-feriado"
              : (ev.quem === "mesv" ? "bloco-mesv" : (ev.quem === "mamae" ? "bloco-mamae" : "bloco-bebe"));
            return `
              <div class="card-evento-bloco ${classeBloco}">
                <strong>${ev.titulo}</strong>
                <small>${ev.hora ? `Às ${ev.hora}` : ev.obs}</small>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  html += `</div>`;
  return html;
}

function renderizarVisaoDiaria() {
  const eventos = obterEventosDoDiaAgenda(diaAgendaSelecionado, true);
  const prevClima = dadosClimaAtual?.porData?.[diaAgendaSelecionado];
  const labelsRep = {
    unico: "Único",
    semanal: "Semanal",
    mensal: "Mensal",
    anual: "Anual"
  };

  const barraClimaDia = prevClima ? `
    <div style="display:flex; align-items:center; justify-content:space-between; background:var(--azul-suave); border:1px solid var(--borda-sutil); border-radius:12px; padding:10px 14px; margin-bottom:10px; font-size:12px;">
      <span style="display:inline-flex; align-items:center; gap:8px; font-weight:600;">
        ${renderIcon(interpretarCodigoClima(prevClima.code).icone)}
        Previsão: ${interpretarCodigoClima(prevClima.code).desc}
      </span>
      <span style="font-weight:700;">Mín ${prevClima.min}° • Máx ${prevClima.max}° • Chuva ${prevClima.chuva}%</span>
    </div>
  ` : "";

  if (eventos.length === 0) {
    return barraClimaDia + `
      <div class="vazio">
        <span class="vazio-ico">${renderIcon("calendario")}</span>
        <p>Nenhum compromisso ou feriado nesta data.</p>
        <button type="button" class="btn-criar-evento" style="margin-top:12px;" onclick="abrirModalEvento('${diaAgendaSelecionado}')">+ Adicionar compromisso neste dia</button>
      </div>
    `;
  }

  return barraClimaDia + eventos.map(ev => {
    const icone = ev.quem === "feriado"
      ? "bandeira"
      : (ev.quem === "mesv" ? "estrela" : (ev.quem === "mamae" ? "usuario" : "bebe"));

    const tagClass = ev.quem === "feriado"
      ? "tag-feriado"
      : (ev.quem === "mesv" ? "tag-mesv" : (ev.quem === "mamae" ? "tag-mamae" : "tag-bebe"));

    const tagTexto = ev.quem === "feriado"
      ? ev.obs
      : (ev.quem === "mesv" ? "Marco" : `${ev.quem === "mamae" ? "Mamãe" : "Bebê"} • ${labelsRep[ev.repeticao] || "Único"}`);

    return `
      <div class="registro">
        <div class="registro-icone ${ev.quem === "mamae" ? "mamae-icone" : ""}">
          ${renderIcon(icone)}
        </div>
        <div class="registro-info">
          <strong>
            ${ev.titulo}
            <span class="tag-agenda ${tagClass}">${tagTexto}</span>
          </strong>
          <small>${ev.obs ? ev.obs : "Agendado no calendário"}</small>
        </div>
        <div class="registro-acoes">
          ${ev.hora ? `<span class="registro-hora">${ev.hora}</span>` : ""}
          ${!ev.automatico ? `<button type="button" class="btn-remover" title="Excluir compromisso" onclick="removerCompromisso('${ev.id}')">×</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

function renderizarAgenda() {
  const areaEl = document.getElementById("agendaAreaPrincipal");
  const tituloEl = document.getElementById("agendaTituloPrincipal");
  if (!areaEl || !tituloEl) return;

  sincronizarFeriadosApi(mesCalendarioAtual.getFullYear(), localUsuario.estado, localUsuario.cidade);
  renderizarMiniCalendario();
  atualizarCardDestaqueAgenda();

  const dataObj = parseDataLocal(diaAgendaSelecionado);

  if (visaoAgendaAtual === "mensal") {
    tituloEl.textContent = mesCalendarioAtual.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    const resumoDiaSelecionado = `
      <div style="margin-top:16px; padding-top:14px; border-top:1px solid var(--borda-sutil);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong style="font-size:13px; text-transform:capitalize;">
            ${dataObj.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
          </strong>
          <button type="button" class="btn-hoje" onclick="abrirModalEvento('${diaAgendaSelecionado}')">+ Neste dia</button>
        </div>
        ${renderizarVisaoDiaria()}
      </div>
    `;
    areaEl.innerHTML = renderizarVisaoMensalGrande() + resumoDiaSelecionado;
  } else if (visaoAgendaAtual === "semanal") {
    const inicioSemana = new Date(dataObj);
    inicioSemana.setDate(dataObj.getDate() - dataObj.getDay());
    const fimSemana = new Date(inicioSemana);
    fimSemana.setDate(inicioSemana.getDate() + 6);
    tituloEl.textContent = `${inicioSemana.getDate()} – ${fimSemana.getDate()} de ${fimSemana.toLocaleDateString("pt-BR", { month: "long" })}`;
    areaEl.innerHTML = renderizarVisaoSemanal();
  } else {
    tituloEl.textContent = dataObj.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
    areaEl.innerHTML = renderizarVisaoDiaria();
  }
}

function selecionarDiaAgenda(dataStr) {
  diaAgendaSelecionado = dataStr;
  const d = parseDataLocal(dataStr);
  mesCalendarioAtual = new Date(d.getFullYear(), d.getMonth(), 1);
  document.getElementById("agData").value = dataStr;
  renderizarAgenda();
}

function removerCompromisso(id) {
  if (confirm("Remover este compromisso da agenda?")) {
    compromissos = compromissos.filter(c => String(c.id) !== String(id));
    salvar();
    atualizarTela();
  }
}

document.querySelectorAll(".view-tab[data-visao]").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".view-tab").forEach(t => t.classList.remove("ativo"));
    tab.classList.add("ativo");
    visaoAgendaAtual = tab.dataset.visao;
    renderizarAgenda();
  });
});

document.getElementById("calMesAnterior").addEventListener("click", () => {
  mesCalendarioAtual.setMonth(mesCalendarioAtual.getMonth() - 1);
  renderizarAgenda();
});

document.getElementById("calMesProximo").addEventListener("click", () => {
  mesCalendarioAtual.setMonth(mesCalendarioAtual.getMonth() + 1);
  renderizarAgenda();
});

document.getElementById("agendaDiaAnterior").addEventListener("click", () => {
  if (visaoAgendaAtual === "mensal") {
    mesCalendarioAtual.setMonth(mesCalendarioAtual.getMonth() - 1);
  } else {
    const d = parseDataLocal(diaAgendaSelecionado);
    d.setDate(d.getDate() - (visaoAgendaAtual === "semanal" ? 7 : 1));
    diaAgendaSelecionado = dataLocal(d);
    mesCalendarioAtual = new Date(d.getFullYear(), d.getMonth(), 1);
  }
  renderizarAgenda();
});

document.getElementById("agendaDiaProximo").addEventListener("click", () => {
  if (visaoAgendaAtual === "mensal") {
    mesCalendarioAtual.setMonth(mesCalendarioAtual.getMonth() + 1);
  } else {
    const d = parseDataLocal(diaAgendaSelecionado);
    d.setDate(d.getDate() + (visaoAgendaAtual === "semanal" ? 7 : 1));
    diaAgendaSelecionado = dataLocal(d);
    mesCalendarioAtual = new Date(d.getFullYear(), d.getMonth(), 1);
  }
  renderizarAgenda();
});

document.getElementById("calIrHoje").addEventListener("click", () => {
  const hoje = new Date();
  mesCalendarioAtual = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
  diaAgendaSelecionado = dataLocal(hoje);
  document.getElementById("agData").value = diaAgendaSelecionado;
  renderizarAgenda();
});

document.getElementById("formCompromisso").addEventListener("submit", (e) => {
  e.preventDefault();
  const quem = document.getElementById("agQuem").value;
  const data = document.getElementById("agData").value;
  const hora = document.getElementById("agHora").value;
  const repeticao = document.getElementById("agRepeticao").value;
  const titulo = document.getElementById("agTitulo").value.trim();
  const obs = document.getElementById("agObs").value.trim();

  if (!data || !titulo) return;

  compromissos.push({
    id: Date.now() + Math.floor(Math.random() * 999),
    quem,
    data,
    hora,
    repeticao,
    titulo,
    obs
  });

  diaAgendaSelecionado = data;
  const d = parseDataLocal(data);
  mesCalendarioAtual = new Date(d.getFullYear(), d.getMonth(), 1);

  document.getElementById("agTitulo").value = "";
  document.getElementById("agObs").value = "";
  document.getElementById("agHora").value = "";

  fecharModalEvento();
  salvar();
  atualizarTela();
});

function atualizarLembreteHome() {
  const box = document.getElementById("boxLembreteAgenda");
  const textoEl = document.getElementById("textoLembreteAgenda");

  const hoje = new Date();
  const amanha = new Date(hoje);
  amanha.setDate(amanha.getDate() + 1);

  const evHoje = obterEventosDoDiaAgenda(dataLocal(hoje), false);
  const evAmanha = obterEventosDoDiaAgenda(dataLocal(amanha), false);

  if (evHoje.length > 0) {
    const primeiro = evHoje[0];
    box.style.display = "flex";
    textoEl.textContent = `Hoje: ${primeiro.titulo}${primeiro.hora ? ` às ${primeiro.hora}` : ""}${evHoje.length > 1 ? ` (+${evHoje.length - 1})` : ""}`;
  } else if (evAmanha.length > 0) {
    const primeiro = evAmanha[0];
    box.style.display = "flex";
    textoEl.textContent = `Amanhã: ${primeiro.titulo}${primeiro.hora ? ` às ${primeiro.hora}` : ""}`;
  } else {
    box.style.display = "none";
  }
}

// ==========================================
// NAVEGAÇÃO DE DATAS E DETALHES RECOLHÍVEIS EM RESUMOS
// ==========================================
document.getElementById("diaAnterior").addEventListener("click", () => {
  const d = parseDataLocal(dataSelecionada);
  d.setDate(d.getDate() - 1);
  dataSelecionada = dataLocal(d);
  editandoRegistroId = null;
  atualizarTela();
});

document.getElementById("diaProximo").addEventListener("click", () => {
  const d = parseDataLocal(dataSelecionada);
  d.setDate(d.getDate() + 1);
  dataSelecionada = dataLocal(d);
  editandoRegistroId = null;
  atualizarTela();
});

document.getElementById("voltarHoje").addEventListener("click", () => {
  dataSelecionada = dataLocal(new Date());
  editandoRegistroId = null;
  atualizarTela();
});

const btnToggleDetalhesDia = document.getElementById("btnToggleDetalhesDia");
const boxDetalhesDiaOpcional = document.getElementById("boxDetalhesDiaOpcional");
if (btnToggleDetalhesDia && boxDetalhesDiaOpcional) {
  btnToggleDetalhesDia.addEventListener("click", () => {
    const aberto = boxDetalhesDiaOpcional.style.display === "block";
    boxDetalhesDiaOpcional.style.display = aberto ? "none" : "block";
    document.getElementById("setaDetalhesDia").textContent = aberto ? "▾" : "▴";
  });
}

// ==========================================
// CRONÔMETRO EM TEMPO REAL (SEM FECHAR CAIXINHAS)
// ==========================================
let ultimoEstadoCronoRenderizado = null;

function alterarMamaCrono(valor) {
  if (!cronoAtual) return;
  cronoAtual.mama = valor;
  salvar();
}

function alterarMlCrono(valor) {
  if (!cronoAtual) return;
  cronoAtual.ml = valor;
  salvar();
}

function alterarObsCrono(valor) {
  if (!cronoAtual) return;
  cronoAtual.obs = valor;
  salvar();
}

function alterarLocalSonoCrono(valor) {
  if (!cronoAtual) return;
  cronoAtual.localSono = valor;

  if (cronoAtual.dormiuId) {
    const regDormiu = registros.find(r => r.id === cronoAtual.dormiuId);
    if (regDormiu) {
      const inicioDate = new Date(regDormiu.timestamp || regDormiu.id);
      const tipoSonoLabel = regDormiu.tipoSono || (ehHorarioNoturno(inicioDate) ? "Sono noturno" : "Soneca");
      regDormiu.localSono = valor;
      regDormiu.obs = valor ? `${tipoSonoLabel} • ${valor}` : tipoSonoLabel;
    }
  }

  salvar();
  atualizarTela();
}

function atualizarCronometroVisual() {
  const boxAtivo = document.getElementById("cronometroAtivo");
  const boxInativo = document.getElementById("cronometroInativo");
  const boxExtra = document.getElementById("cronoMamaContainer");

  if (!cronoAtual) {
    boxAtivo.style.display = "none";
    boxInativo.style.display = "grid";
    ultimoEstadoCronoRenderizado = null;
    return;
  }

  boxAtivo.style.display = "flex";
  boxInativo.style.display = "none";

  // Só monta os campos uma vez ao iniciar/trocar o cronômetro (não fecha o seletor no celular!)
  const chaveEstado = `${cronoAtual.tipo}-${cronoAtual.inicio}`;
  if (ultimoEstadoCronoRenderizado !== chaveEstado) {
    ultimoEstadoCronoRenderizado = chaveEstado;

    document.getElementById("cronoTipoLabel").textContent =
      cronoAtual.tipo === "Mamou" ? "MAMADA EM ANDAMENTO" : "SONO EM ANDAMENTO";
    document.getElementById("cronoInicioInfo").textContent =
      `Iniciado às ${formatarHora(new Date(cronoAtual.inicio))}`;

    if (boxExtra) {
      boxExtra.style.display = "flex";
      boxExtra.style.flexWrap = "wrap";
      boxExtra.style.gap = "8px";
      if (boxExtra) {
  const btnTrocarHtml = cronoAtual.tipo === "Mamou"
    ? `<button type="button" class="btn-trocar-crono" onclick="trocarCategoriaCronometro('Soneca')">Trocar para Soneca</button>`
    : `<button type="button" class="btn-trocar-crono" onclick="trocarCategoriaCronometro('Mamou')">Trocar para Mamada</button>`;
  boxExtra.insertAdjacentHTML("beforeend", btnTrocarHtml);
}

      if (cronoAtual.tipo === "Mamou") {
        const opcoes = ["", ...opcoesMamaLista];
        const labels = ["Escolher mama...", ...opcoesMamaLista];
        boxExtra.innerHTML = `
          <select id="selectMamaCrono" onchange="alterarMamaCrono(this.value)" style="min-width:140px;">
            ${opcoes.map((op, i) => `<option value="${op}" ${(cronoAtual.mama || "") === op ? "selected" : ""}>${labels[i]}</option>`).join("")}
          </select>
          <input type="number" id="inputMlCrono" min="0" max="500" placeholder="ml (opc.)" value="${escaparHtmlAttr(cronoAtual.ml || "")}" oninput="alterarMlCrono(this.value)" style="width:92px;">
          <input type="text" id="inputObsCrono" placeholder="Observação..." value="${escaparHtmlAttr(cronoAtual.obs || "")}" oninput="alterarObsCrono(this.value)" style="flex:1; min-width:140px;">
        `;
      } else {
        const opcoes = ["", ...opcoesLocalSonoLista];
        const labels = ["Onde está dormindo...", ...opcoesLocalSonoLista];
        boxExtra.innerHTML = `
          <select id="selectLocalSonoCrono" onchange="alterarLocalSonoCrono(this.value)" style="min-width:155px;">
            ${opcoes.map((op, i) => `<option value="${op}" ${(cronoAtual.localSono || "") === op ? "selected" : ""}>${labels[i]}</option>`).join("")}
          </select>
          <input type="text" id="inputObsCrono" placeholder="Observação da soneca..." value="${escaparHtmlAttr(cronoAtual.obs || "")}" oninput="alterarObsCrono(this.value)" style="flex:1; min-width:140px;">
        `;
      }
    }
  }

  // Atualiza exclusivamente os dígitos do relógio a cada segundo
  const diffSeg = Math.max(0, Math.floor((Date.now() - cronoAtual.inicio) / 1000));
  const min = String(Math.floor(diffSeg / 60)).padStart(2, "0");
  const seg = String(diffSeg % 60).padStart(2, "0");
  document.getElementById("cronoDisplay").textContent = `${min}:${seg}`;
}
function trocarCategoriaCronometro(novoTipo) {
  if (!cronoAtual || cronoAtual.tipo === novoTipo) return;

  const obsAtualEl = document.getElementById("inputObsCrono");
  if (obsAtualEl) cronoAtual.obs = obsAtualEl.value.trim();

  const inicioOriginal = cronoAtual.inicio;
  const inicioDate = new Date(inicioOriginal);

  if (cronoAtual.tipo === "Soneca" && novoTipo === "Mamou") {
    if (cronoAtual.dormiuId) {
      registros = registros.filter(r => r.id !== cronoAtual.dormiuId);
    }
    cronoAtual.dormiuId = null;
    cronoAtual.localSono = "";
    cronoAtual.tipo = "Mamou";
    cronoAtual.mama = cronoAtual.mama || "";
    cronoAtual.ml = cronoAtual.ml || "";
  } else if (cronoAtual.tipo === "Mamou" && novoTipo === "Soneca") {
    const dormiuId = inicioOriginal + Math.floor(Math.random() * 999);
    const tipoSonoLabel = ehHorarioNoturno(inicioDate) ? "Sono noturno" : "Soneca";
    cronoAtual.tipo = "Soneca";
    cronoAtual.mama = "";
    cronoAtual.ml = "";
    cronoAtual.dormiuId = dormiuId;
    cronoAtual.localSono = cronoAtual.localSono || "";

    registrar("Dormiu", {
      idCustom: dormiuId,
      dataCustom: inicioDate,
      tipoSonoCustom: tipoSonoLabel,
      localSonoCustom: cronoAtual.localSono,
      obsCustom: cronoAtual.localSono ? `${tipoSonoLabel} • ${cronoAtual.localSono}` : tipoSonoLabel
    });
  }

  ultimoEstadoCronoRenderizado = null;
  salvar();
  atualizarCronometroVisual();
  atualizarTela();
}

let finalizandoCronoLock = false;

function concluirCronometroAtivo(dataFimCustom = null) {
  if (!cronoAtual || finalizandoCronoLock) return false;
  finalizandoCronoLock = true;

  try {
    const cronoSnap = { ...cronoAtual };
    const fim = dataFimCustom ? new Date(dataFimCustom) : new Date();
    const duracaoMin = Math.max(1, Math.round((fim.getTime() - cronoSnap.inicio) / 60000));

    const selectMamaEl = document.getElementById("selectMamaCrono");
    const inputMlEl = document.getElementById("inputMlCrono");
    const inputObsEl = document.getElementById("inputObsCrono");
    const selectLocalEl = document.getElementById("selectLocalSonoCrono");

    const valSelectForm = document.getElementById("mamaManual").value;
    const mama = (selectMamaEl ? selectMamaEl.value : cronoSnap.mama) || (opcoesMamaLista.includes(valSelectForm) ? valSelectForm : "");
    const localSono = (selectLocalEl ? selectLocalEl.value : cronoSnap.localSono) || (opcoesLocalSonoLista.includes(valSelectForm) ? valSelectForm : "");
    const ml = (inputMlEl ? inputMlEl.value : cronoSnap.ml) || document.getElementById("mlManual").value || "";
    const obsCrono = inputObsEl ? inputObsEl.value.trim() : (cronoSnap.obs || "");
    const obsForm = document.getElementById("obsManual").value.trim();
    const obsExtra = [obsCrono, obsForm].filter(Boolean).join(" • ");

    // Zera o cronômetro ANTES de registrar/salvar para não voltar pelo Realtime
    cronoAtual = null;
    ultimoEstadoCronoRenderizado = null;
    window.ultimoLimpoCronoMs = Date.now();
    atualizarCronometroVisual();

    if (cronoSnap.tipo === "Mamou") {
      const detalhes = [`Duração: ${formatarDuracao(duracaoMin)}`];
      if (mama) detalhes.push(mama);
      if (ml) detalhes.push(`${ml}ml`);
      if (obsExtra) detalhes.push(obsExtra);

      registrar("Mamou", {
        dataCustom: fim,
        obsCustom: detalhes.join(" • "),
        duracaoMinutos: duracaoMin,
        mamaCustom: mama,
        mlCustom: ml
      });
    } else if (cronoSnap.tipo === "Soneca") {
      let duracaoReal = duracaoMin;
      if (cronoSnap.dormiuId) {
        const regDormiu = registros.find(r => r.id === cronoSnap.dormiuId);
        if (regDormiu) {
          const inicioDate = new Date(regDormiu.timestamp || regDormiu.id);
          const divisao = dividirSonoDiaNoite(inicioDate.getTime(), fim.getTime());
          duracaoReal = divisao.total || duracaoMin;
          const tipoSonoLabel = divisao.minutosNoturno >= divisao.minutosDiurno ? "Sono noturno" : "Soneca";
          const partes = [tipoSonoLabel, `Duração: ${formatarDuracao(duracaoReal)}`];
          if (localSono) partes.push(localSono);
          regDormiu.tipoSono = tipoSonoLabel;
          regDormiu.duracaoMinutos = duracaoReal;
          regDormiu.localSono = localSono;
          regDormiu.obs = partes.join(" • ");
        }
      }

      const partesAcordou = [`Dormiu por ${formatarDuracao(duracaoReal)}`];
      if (localSono) partesAcordou.push(localSono.toLowerCase());
      if (obsExtra) partesAcordou.push(obsExtra);

      registrar("Acordou", {
        dataCustom: fim,
        obsCustom: partesAcordou.join(" • ")
      });
    }

    document.getElementById("mamaManual").value = "";
    document.getElementById("mlManual").value = "";
    document.getElementById("obsManual").value = "";
    document.getElementById("horaManual").value = "";
    document.querySelectorAll(".tag-obs-btn").forEach(btn => btn.classList.remove("selecionada"));

    salvar();
    atualizarCronometroVisual();
    atualizarTela();
    return true;
  } finally {
    setTimeout(() => {
      finalizandoCronoLock = false;
    }, 500);
  }
}

document.getElementById("btnStartMamada").addEventListener("click", () => {
  const val = document.getElementById("mamaManual").value || "";
  const mamaPreSelecionada = opcoesMamaLista.includes(val) ? val : "";
  const mlPre = document.getElementById("mlManual").value || "";
  const obsPre = document.getElementById("obsManual").value.trim();
  window.ultimoLimpoCronoMs = 0;
  cronoAtual = {
    tipo: "Mamou",
    inicio: Date.now(),
    mama: mamaPreSelecionada,
    ml: mlPre,
    obs: obsPre
  };
  ultimoEstadoCronoRenderizado = null;
  salvar();
  atualizarCronometroVisual();
});

document.getElementById("btnStartSoneca").addEventListener("click", () => {
  const val = document.getElementById("mamaManual").value || "";
  const localPreSelecionado = opcoesLocalSonoLista.includes(val) ? val : "";
  const obsPre = document.getElementById("obsManual").value.trim();
  const inicioTs = Date.now();
  const inicioDate = new Date(inicioTs);
  const dormiuId = inicioTs + Math.floor(Math.random() * 999);
  const tipoSonoLabel = ehHorarioNoturno(inicioDate) ? "Sono noturno" : "Soneca";

  window.ultimoLimpoCronoMs = 0;
  cronoAtual = {
    tipo: "Soneca",
    inicio: inicioTs,
    localSono: localPreSelecionado,
    obs: obsPre,
    dormiuId: dormiuId
  };
  ultimoEstadoCronoRenderizado = null;

  registrar("Dormiu", {
    idCustom: dormiuId,
    dataCustom: inicioDate,
    tipoSonoCustom: tipoSonoLabel,
    localSonoCustom: localPreSelecionado,
    obsCustom: localPreSelecionado ? `${tipoSonoLabel} • ${localPreSelecionado}` : tipoSonoLabel
  });

  salvar();
  atualizarCronometroVisual();
});

document.getElementById("btnCancelarCrono").addEventListener("click", () => {
  // Remove o registro "Dormiu" iniciado junto com o cronômetro cancelado para não travar a contagem
  if (cronoAtual && cronoAtual.dormiuId) {
    registros = registros.filter(r => r.id !== cronoAtual.dormiuId);
  }
  cronoAtual = null;
  ultimoEstadoCronoRenderizado = null;
  window.ultimoLimpoCronoMs = Date.now();
  salvar();
  atualizarCronometroVisual();
  atualizarTela();
});

document.getElementById("btnFinalizarCrono").addEventListener("click", () => {
  const inputHoraEl = document.getElementById("horaManual");
  const horaManual = inputHoraEl ? inputHoraEl.value : "";
  if (horaManual && /^\d{2}:\d{2}$/.test(horaManual)) {
    const [hh, mm] = horaManual.split(":").map(Number);
    const dataFimManual = new Date();
    dataFimManual.setHours(hh, mm, 0, 0);
    if (cronoAtual && dataFimManual.getTime() < cronoAtual.inicio - 12 * 3600000) {
      dataFimManual.setDate(dataFimManual.getDate() + 1);
    }
    concluirCronometroAtivo(dataFimManual);
  } else {
    concluirCronometroAtivo();
  }
});

// ==========================================
// OPÇÕES EXPANDIDAS: NINHO / COLO / TUMMY TIME + ESTADOS
// ==========================================
const btnAcaoNinho = document.getElementById("btnAcaoNinho");
const boxOpcoesNinho = document.getElementById("boxOpcoesNinho");
let localAtividadeSelecionado = "No ninho";

function renderizarSeletorNinhoExpandido() {
  if (!boxOpcoesNinho) return;
  const locais = ["No ninho", "No colo", "Tummy time"];
  const estados = [
    "Quietinho / Acordado",
    "Dormindo",
    "Brincando",
    "Conversando",
    "Gostando",
    "Irritado / Cansado"
  ];

  boxOpcoesNinho.innerHTML = `
    <div class="ninho-expandido-box">
      <div class="ninho-grupo">
        <small>1. Onde / Atividade:</small>
        <div class="ninho-chips-row">
          ${locais.map(loc => `
            <button type="button" class="chip-ninho-local ${localAtividadeSelecionado === loc ? "ativo" : ""}" onclick="selecionarLocalNinho('${loc}')">
              ${loc}
            </button>
          `).join("")}
        </div>
      </div>
      <div class="ninho-grupo">
        <small>2. Como ele está agora (toque para registrar):</small>
        <div class="ninho-chips-row">
          ${estados.map(est => `
            <button type="button" class="chip-ninho-estado" onclick="registrarNinho('${est}')">
              ${est}
            </button>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function selecionarLocalNinho(local) {
  localAtividadeSelecionado = local;
  renderizarSeletorNinhoExpandido();
}

btnAcaoNinho.addEventListener("click", () => {
  const visivel = boxOpcoesNinho.style.display === "flex";
  if (!visivel) {
    renderizarSeletorNinhoExpandido();
    boxOpcoesNinho.style.display = "flex";
    btnAcaoNinho.classList.add("selecionado-ninho");
  } else {
    fecharOpcoesNinho();
  }
});

function fecharOpcoesNinho() {
  boxOpcoesNinho.style.display = "none";
  btnAcaoNinho.classList.remove("selecionado-ninho");
}

function registrarNinho(estado) {
  const obsExtra = document.getElementById("obsManual").value.trim();
  const partes = [estado];
  if (obsExtra) partes.push(obsExtra);

  const eventoEscolhido = localAtividadeSelecionado || "No ninho";
  fecharOpcoesNinho();
  registrar(eventoEscolhido, { obsCustom: partes.join(" • ") });
  document.getElementById("obsManual").value = "";
  document.querySelectorAll(".tag-obs-btn").forEach(btn => btn.classList.remove("selecionada"));
}

// ==========================================
// VITAMINAS E REMÉDIOS INTEGRADOS (1 TOQUE)
// ==========================================
const btnToggleAddVitamina = document.getElementById("btnToggleAddVitamina");
const boxAddVitaminaRapida = document.getElementById("boxAddVitaminaRapida");

if (btnToggleAddVitamina && boxAddVitaminaRapida) {
  btnToggleAddVitamina.addEventListener("click", () => {
    const aberto = boxAddVitaminaRapida.style.display === "flex";
    boxAddVitaminaRapida.style.display = aberto ? "none" : "flex";
    if (!aberto) document.getElementById("novoRemedioNome").focus();
  });
}

document.getElementById("btnAddRemedio").addEventListener("click", () => {
  const input = document.getElementById("novoRemedioNome");
  const nome = input.value.trim();
  if (!nome) return;
  if (!remedios.includes(nome)) {
    remedios.push(nome);
    salvar();
    atualizarTela();
  }
  input.value = "";
  if (boxAddVitaminaRapida) boxAddVitaminaRapida.style.display = "none";
});

function alternarRemedioHoje(nomeRemedio) {
  const hojeStr = dataLocal(new Date());
  const jaTomou = registros.find(
    r => r.data === hojeStr && r.evento === "Vitamina / Remédio" && r.remedioNome === nomeRemedio
  );

  if (jaTomou) {
    registros = registros.filter(r => r.id !== jaTomou.id);
  } else {
    const agora = new Date();
    registros.push({
      id: Date.now() + Math.floor(Math.random() * 999),
      timestamp: agora.getTime(),
      evento: "Vitamina / Remédio",
      remedioNome: nomeRemedio,
      horario: formatarHora(agora),
      data: hojeStr,
      obs: nomeRemedio
    });
  }
  salvar();
  atualizarTela();
}

function removerRemedioLista(nomeRemedio) {
  if (confirm(`Remover "${nomeRemedio}" da lista diária?`)) {
    remedios = remedios.filter(r => r !== nomeRemedio);
    salvar();
    atualizarTela();
  }
}

function renderizarRemediosRapido() {
  const container = document.getElementById("listaRemediosRapida");
  if (!container) return;
  const hojeStr = dataLocal(new Date());

  if (remedios.length === 0) {
    container.innerHTML = `<small style="color:var(--cinza);">Nenhuma vitamina cadastrada. Toque em "+ Adicionar" acima.</small>`;
    return;
  }

  container.innerHTML = remedios.map(nome => {
    const registroDia = registros.find(
      r => r.data === hojeStr && r.evento === "Vitamina / Remédio" && r.remedioNome === nome
    );
    const tomado = Boolean(registroDia);
    const nomeEscapado = nome.replace(/'/g, "\\'");

    return `
      <div class="vit-chip ${tomado ? "tomado" : ""}">
        <button type="button" class="vit-chip-btn" onclick="alternarRemedioHoje('${nomeEscapado}')">
          <span class="vit-check-bolinha">${tomado ? renderIcon("check") : ""}</span>
          <span>${nome}</span>
          ${tomado ? `<small>${registroDia.horario}</small>` : ""}
        </button>
        <button type="button" class="vit-chip-del" title="Remover vitamina" onclick="removerRemedioLista('${nomeEscapado}')">×</button>
      </div>
    `;
  }).join("");
}

// ==========================================
// REGISTROS DA ROTINA, EDIÇÃO COMPLETA E PREVISÕES
// ==========================================
function adicionarTagObs(textoTag) {
  const input = document.getElementById("obsManual");
  if (!input) return;
  const atual = input.value.trim();
  let partes = atual ? atual.split(" • ").map(p => p.trim()).filter(Boolean) : [];

  if (partes.includes(textoTag)) {
    partes = partes.filter(p => p !== textoTag);
  } else {
    partes.push(textoTag);
  }

  input.value = partes.join(" • ");

  document.querySelectorAll(".tag-obs-btn").forEach(btn => {
    btn.classList.toggle("selecionada", partes.includes(btn.textContent.trim()));
  });
}

function registrar(evento, opcoes = {}) {
  const agora = new Date();
  const horaManual = document.getElementById("horaManual").value;
  const obsManual = document.getElementById("obsManual").value.trim();
  const selectVal = document.getElementById("mamaManual").value;

  let dataEvento = opcoes.dataCustom ? new Date(opcoes.dataCustom) : new Date(agora);
  if (!opcoes.dataCustom && horaManual) {
    const [hh, mm] = horaManual.split(":").map(Number);
    dataEvento.setHours(hh, mm, 0, 0);
  }

  if (!opcoes.dataCustom && cronoAtual) {
    if (evento === "Acordou" && cronoAtual.tipo === "Soneca") {
      concluirCronometroAtivo(dataEvento);
      return;
    }
    if (evento === "Mamou" && cronoAtual.tipo === "Mamou") {
      concluirCronometroAtivo(dataEvento);
      return;
    }
  }

  const mamaManual = opcoes.mamaCustom !== undefined
    ? opcoes.mamaCustom
    : (opcoesMamaLista.includes(selectVal) ? selectVal : "");

  const localSonoManual = opcoes.localSonoCustom !== undefined
    ? opcoes.localSonoCustom
    : (opcoesLocalSonoLista.includes(selectVal) ? selectVal : "");

  const mlManual = opcoes.mlCustom !== undefined ? opcoes.mlCustom : document.getElementById("mlManual").value;
  const tipoSonoAuto = evento === "Dormiu"
    ? (opcoes.tipoSonoCustom || (ehHorarioNoturno(dataEvento) ? "Sono noturno" : "Soneca"))
    : "";

  let partesObs = [];
  if (opcoes.obsCustom) {
    partesObs.push(opcoes.obsCustom);
  } else {
    if (evento === "Mamou") {
      if (mamaManual) partesObs.push(mamaManual);
      if (mlManual) partesObs.push(`${mlManual}ml`);
    } else if (evento === "Dormiu") {
      partesObs.push(tipoSonoAuto);
      if (localSonoManual) partesObs.push(localSonoManual);
    }
    if (obsManual) partesObs.push(obsManual);
  }

  const registro = {
    id: opcoes.idCustom || (dataEvento.getTime() + Math.floor(Math.random() * 999)),
    timestamp: dataEvento.getTime(),
    evento,
    horario: formatarHora(dataEvento),
    data: dataLocal(dataEvento),
    obs: partesObs.join(" • "),
    duracaoMinutos: opcoes.duracaoMinutos || 0,
    mama: evento === "Mamou" ? mamaManual : "",
    ml: evento === "Mamou" ? mlManual : "",
    localSono: evento === "Dormiu" ? localSonoManual : "",
    tipoSono: tipoSonoAuto
  };

  registros.push(registro);

  if (!opcoes.dataCustom) {
    document.getElementById("horaManual").value = "";
    document.getElementById("obsManual").value = "";
    document.getElementById("mamaManual").value = "";
    document.getElementById("mlManual").value = "";
    document.querySelectorAll(".tag-obs-btn").forEach(btn => btn.classList.remove("selecionada"));
    dataSelecionada = dataLocal(new Date());
  }

  salvar();
  atualizarTela();
}

function remover(id) {
  registros = registros.filter(r => r.id !== id);
  if (editandoRegistroId === id) editandoRegistroId = null;
  salvar();
  atualizarTela();
}

function abrirEditorHorario(id) {
  editandoRegistroId = editandoRegistroId === id ? null : id;
  atualizarTela();
}

function extrairNotasExtrasObs(obsTexto, mamaAtual, mlAtual) {
  if (!obsTexto) return [];
  return obsTexto
    .split("•")
    .map(p => p.trim())
    .filter(p => {
      if (!p) return false;
      if (/^Duração:/i.test(p)) return false;
      if (/^Dormiu por /i.test(p)) return false;
      if (p === "Soneca" || p === "Sono noturno") return false;
      if (mamaAtual && p === mamaAtual) return false;
      if (mlAtual && p === `${mlAtual}ml`) return false;
      if (opcoesLocalSonoLista.some(loc => p.toLowerCase() === loc.toLowerCase())) return false;
      return true;
    });
}

function sincronizarParSonoVinculado(regEditado) {
  // Procura em TODOS os registros (funciona mesmo cruzando a meia-noite!)
  const todosOrdenados = [...registros].sort((a, b) => (a.timestamp || a.id) - (b.timestamp || b.id));
  const idx = todosOrdenados.findIndex(r => r.id === regEditado.id);
  if (idx === -1) return;

  // Caso 1: Editou "Acordou" -> procura o "Dormiu" imediatamente anterior
  if (ehEventoDespertar(regEditado.evento)) {
    let regDormiuAnterior = null;
    for (let i = idx - 1; i >= 0; i--) {
      if (ehEventoDespertar(todosOrdenados[i].evento)) break;
      if (ehEventoDormir(todosOrdenados[i].evento)) {
        regDormiuAnterior = todosOrdenados[i];
        break;
      }
    }

    if (regDormiuAnterior) {
      const tsInicio = regDormiuAnterior.timestamp || regDormiuAnterior.id;
      const tsFim = regEditado.timestamp || regEditado.id;
      if (tsFim > tsInicio) {
        const divisao = dividirSonoDiaNoite(tsInicio, tsFim);
        const novaDuracao = divisao.total;
        const tipoSonoLabel = divisao.minutosNoturno >= divisao.minutosDiurno ? "Sono noturno" : "Soneca";

        regDormiuAnterior.duracaoMinutos = novaDuracao;
        regDormiuAnterior.tipoSono = tipoSonoLabel;
        const extrasDormiu = extrairNotasExtrasObs(regDormiuAnterior.obs, "", "");
        const partesDormiu = [tipoSonoLabel, `Duração: ${formatarDuracao(novaDuracao)}`];
        if (regDormiuAnterior.localSono) partesDormiu.push(regDormiuAnterior.localSono);
        partesDormiu.push(...extrasDormiu);
        regDormiuAnterior.obs = partesDormiu.join(" • ");

        regEditado.duracaoMinutos = novaDuracao;
        const extrasAcordou = extrairNotasExtrasObs(regEditado.obs, "", "");
        const partesAcordou = [`Dormiu por ${formatarDuracao(novaDuracao)}`];
        if (regDormiuAnterior.localSono) partesAcordou.push(regDormiuAnterior.localSono.toLowerCase());
        partesAcordou.push(...extrasAcordou);
        regEditado.obs = partesAcordou.join(" • ");
      }
    }
  }

  // Caso 2: Editou "Dormiu" -> procura o "Acordou" imediatamente posterior
  if (ehEventoDormir(regEditado.evento)) {
    let regAcordouPosterior = null;
    for (let i = idx + 1; i < todosOrdenados.length; i++) {
      if (ehEventoDormir(todosOrdenados[i].evento)) break;
      if (ehEventoDespertar(todosOrdenados[i].evento)) {
        regAcordouPosterior = todosOrdenados[i];
        break;
      }
    }

    if (regAcordouPosterior) {
      const tsInicio = regEditado.timestamp || regEditado.id;
      const tsFim = regAcordouPosterior.timestamp || regAcordouPosterior.id;
      if (tsFim > tsInicio) {
        const divisao = dividirSonoDiaNoite(tsInicio, tsFim);
        const novaDuracao = divisao.total;
        const tipoSonoLabel = divisao.minutosNoturno >= divisao.minutosDiurno ? "Sono noturno" : "Soneca";

        regEditado.duracaoMinutos = novaDuracao;
        regEditado.tipoSono = tipoSonoLabel;
        const extrasDormiu = extrairNotasExtrasObs(regEditado.obs, "", "");
        const partesDormiu = [tipoSonoLabel, `Duração: ${formatarDuracao(novaDuracao)}`];
        if (regEditado.localSono) partesDormiu.push(regEditado.localSono);
        partesDormiu.push(...extrasDormiu);
        regEditado.obs = partesDormiu.join(" • ");

        regAcordouPosterior.duracaoMinutos = novaDuracao;
        const extrasAcordou = extrairNotasExtrasObs(regAcordouPosterior.obs, "", "");
        const partesAcordou = [`Dormiu por ${formatarDuracao(novaDuracao)}`];
        if (regEditado.localSono) partesAcordou.push(regEditado.localSono.toLowerCase());
        partesAcordou.push(...extrasAcordou);
        regAcordouPosterior.obs = partesAcordou.join(" • ");
      }
    }
  }
}

function salvarEdicaoRegistro(id) {
  const inputHora = document.getElementById(`input-hora-${id}`);
  const selectEvento = document.getElementById(`input-evento-${id}`);
  const selectExtra = document.getElementById(`input-extra-${id}`);
  const inputDuracao = document.getElementById(`input-duracao-${id}`);
  const inputObs = document.getElementById(`input-obs-${id}`);

  const inputData = document.getElementById(`input-data-${id}`);
if (!inputHora || !/^\d{2}:\d{2}$/.test(inputHora.value)) return;

const reg = registros.find(r => r.id === id);
if (!reg) return;

const tsFimAntigo = reg.timestamp || reg.id;
const duracaoAntiga = Number(reg.duracaoMinutos) || 0;
const novaDataStr = (inputData && /^\d{4}-\d{2}-\d{2}$/.test(inputData.value)) ? inputData.value : reg.data;
const dataMudou = reg.data !== novaDataStr;
const horaMudou = reg.horario !== inputHora.value || dataMudou;

const [hh, mm] = inputHora.value.split(":").map(Number);
const dataBase = parseDataLocal(novaDataStr);
dataBase.setHours(hh, mm, 0, 0);

  const temInputDuracao = inputDuracao && inputDuracao.value !== "";
  const duracaoDigitada = temInputDuracao ? Math.max(0, Number(inputDuracao.value)) : duracaoAntiga;
  const duracaoInputMudou = temInputDuracao && duracaoDigitada !== duracaoAntiga;

  let novaDuracao = duracaoDigitada;

  // Se editou o horário final de uma mamada cronometrada (sem mexer manualmente no campo min), recalcula a duração
  if ((selectEvento?.value || reg.evento) === "Mamou" && horaMudou && !duracaoInputMudou && duracaoAntiga > 0) {
    const tsInicioEstimado = tsFimAntigo - duracaoAntiga * 60000;
    const diffNovoMin = Math.round((dataBase.getTime() - tsInicioEstimado) / 60000);
    if (diffNovoMin >= 1 && diffNovoMin <= 180) {
      novaDuracao = diffNovoMin;
    }
  }

  reg.horario = inputHora.value;
  reg.timestamp = dataBase.getTime();
  reg.data = dataLocal(dataBase);

  if (selectEvento && selectEvento.value) {
    reg.evento = selectEvento.value;
  }

  reg.duracaoMinutos = novaDuracao;

  const extraVal = selectExtra ? selectExtra.value : "";
  if (reg.evento === "Mamou") {
    reg.mama = extraVal;
    reg.localSono = "";
  } else if (reg.evento === "Dormiu") {
    reg.localSono = extraVal;
    reg.mama = "";
    reg.tipoSono = ehHorarioNoturno(dataBase) ? "Sono noturno" : "Soneca";
  } else {
    reg.mama = "";
    reg.localSono = "";
  }

  const obsDigitada = inputObs ? inputObs.value.trim() : "";
  if (reg.evento === "Mamou") {
    const partes = [];
    if (novaDuracao > 0) partes.push(`Duração: ${formatarDuracao(novaDuracao)}`);
    if (reg.mama) partes.push(reg.mama);
    if (reg.ml) partes.push(`${reg.ml}ml`);
    partes.push(...extrairNotasExtrasObs(obsDigitada, reg.mama, reg.ml));
    reg.obs = partes.join(" • ");
  } else if (reg.evento === "Dormiu") {
    const partes = [reg.tipoSono];
    if (novaDuracao > 0) partes.push(`Duração: ${formatarDuracao(novaDuracao)}`);
    if (reg.localSono) partes.push(reg.localSono);
    partes.push(...extrairNotasExtrasObs(obsDigitada, "", ""));
    reg.obs = partes.join(" • ");
  } else {
    reg.obs = obsDigitada;
  }

  // Sempre recalcula o par Dormiu <-> Acordou quando o horário mudar
  if (horaMudou && (ehEventoDormir(reg.evento) || ehEventoDespertar(reg.evento))) {
    sincronizarParSonoVinculado(reg);
  }

  editandoRegistroId = null;
  salvar();
  atualizarTela();f
}

function escaparHtmlAttr(texto) {
  return String(texto || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function ehEventoDormir(nomeEvento) {
  return nomeEvento === "Dormiu" || nomeEvento === "Soneca";
}

function ehEventoDespertar(nomeEvento) {
  return nomeEvento === "Acordou" || nomeEvento === "Despertou da soneca";
}

function detectarMamaRegistro(r) {
  if (r.mama) return r.mama;
  if (!r.obs) return "";
  return opcoesMamaLista.find(m => r.obs.includes(m)) || "";
}

function montarListaRegistros(lista) {
  if (lista.length === 0) {
    return `
      <div class="vazio">
        <span class="vazio-ico">${renderIcon("broto")}</span>
        <p>Nenhum registro nesta data.</p>
      </div>
    `;
  }

  const ordenados = [...lista].sort((a, b) => (b.timestamp || b.id) - (a.timestamp || a.id));

  return ordenados.map((r, index) => {
    let textoIntervalo = "";
    const proximoMaisAntigo = ordenados[index + 1];
    if (proximoMaisAntigo) {
      const diffMin = Math.round(((r.timestamp || r.id) - (proximoMaisAntigo.timestamp || proximoMaisAntigo.id)) / 60000);
      if (diffMin > 0) {
        textoIntervalo = ` • ${formatarDuracao(diffMin)} após anterior`;
      }
    }

    const estaEditando = editandoRegistroId === r.id;
    const tituloExibicao = r.evento === "Dormiu"
      ? (r.tipoSono || (ehHorarioNoturno(new Date(r.timestamp || r.id)) ? "Sono noturno" : "Soneca"))
      : r.evento;

    const mamaUsada = r.evento === "Mamou" ? detectarMamaRegistro(r) : "";
    const badgeMamaHtml = mamaUsada
      ? `<span class="medida-pill mama-pill">${mamaUsada}</span>`
      : "";

    let extraEdicaoHtml = "";
    if (r.evento === "Mamou" || r.evento === "Dormiu") {
      const listaOp = r.evento === "Mamou" ? opcoesMamaLista : opcoesLocalSonoLista;
      const valAtual = r.evento === "Mamou" ? (mamaUsada || "") : (r.localSono || "");
      extraEdicaoHtml = `
        <select id="input-extra-${r.id}" title="Mama ou Local">
          <option value="">Sem detalhe</option>
          ${listaOp.map(op => `<option value="${op}" ${valAtual === op ? "selected" : ""}>${op}</option>`).join("")}
        </select>
      `;
    }

    return `
      <div class="registro">
        <div class="registro-icone">${renderIcon(iconesEventos[r.evento] || "nuvem")}</div>
        <div class="registro-info">
          <strong style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span>${tituloExibicao}</span>
            ${badgeMamaHtml}
          </strong>
          <small>${r.obs ? `${r.obs}` : "Sem observação"}${textoIntervalo}</small>
        </div>
        <div class="registro-acoes">
          <span class="registro-hora" title="Toque para editar" onclick="abrirEditorHorario(${r.id})">${r.horario}</span>
          <button type="button" class="btn-editar-hora" title="Editar registro" onclick="abrirEditorHorario(${r.id})">${renderIcon("editar")}</button>
          <button type="button" class="btn-remover" title="Remover registro" onclick="remover(${r.id})">×</button>
        </div>

        ${estaEditando ? `
          <div class="editor-completo-box">
            <div class="editor-linha-campos">
              <select id="input-evento-${r.id}" title="Tipo de evento">
                ${opcoesEventosEdicao.map(ev => `<option value="${ev}" ${r.evento === ev ? "selected" : ""}>${ev}</option>`).join("")}
              </select>
              <input type="date" id="input-data-${r.id}" value="${r.data}">
              <input type="time" id="input-hora-${r.id}" value="${r.horario}">
              ${extraEdicaoHtml}
              ${(r.evento === "Mamou" || r.evento === "Dormiu") ? `<input type="number" id="input-duracao-${r.id}" min="0" max="720" value="${r.duracaoMinutos || ""}" placeholder="min">` : ""}
            </div>
            <div class="editor-linha-campos">
              <input type="text" id="input-obs-${r.id}" value="${escaparHtmlAttr(r.obs)}" placeholder="Observação...">
              <button type="button" class="btn-salvar-hora" onclick="salvarEdicaoRegistro(${r.id})">Salvar</button>
              <button type="button" class="btn-cancelar-hora" onclick="abrirEditorHorario(${r.id})">×</button>
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }).join("");
}

// Emparelha Dormiu -> Acordou mesmo atravessando a meia-noite (ex: 22:40 -> 05:16)
function ehHorarioNoturno(dataObj) {
  const h = dataObj.getHours();
  return h >= 19 || h < 6;
}

// Divide qualquer sono exatamente pelos minutos entre 06h–18h59 (Dia) e 19h–05h59 (Noite)
function dividirSonoDiaNoite(tsInicio, tsFim) {
  if (!tsFim || !tsInicio || tsFim <= tsInicio) {
    return { minutosDiurno: 0, minutosNoturno: 0, total: 0 };
  }

  let minutosDiurno = 0;
  let minutosNoturno = 0;
  const total = Math.min(Math.max(1, Math.round((tsFim - tsInicio) / 60000)), 1440);

  for (let i = 0; i < total; i++) {
    const h = new Date(tsInicio + i * 60000).getHours();
    if (h >= 19 || h < 6) {
      minutosNoturno++;
    } else {
      minutosDiurno++;
    }
  }

  return {
    minutosDiurno,
    minutosNoturno,
    total: minutosDiurno + minutosNoturno
  };
}

function extrairBlocosSonoCompletos() {
  const todosOrdenados = [...registros].sort((a, b) => (a.timestamp || a.id) - (b.timestamp || b.id));
  const blocos = [];

  for (let i = 0; i < todosOrdenados.length; i++) {
    const atual = todosOrdenados[i];
    if (!ehEventoDormir(atual.evento)) continue;

    const tsInicio = atual.timestamp || atual.id;
    let despertarPar = null;

    for (let j = i + 1; j < todosOrdenados.length; j++) {
      const prox = todosOrdenados[j];
      if (ehEventoDormir(prox.evento)) break;
      if (ehEventoDespertar(prox.evento)) {
        despertarPar = prox;
        break;
      }
    }

    if (despertarPar) {
      const tsFim = despertarPar.timestamp || despertarPar.id;
      const diffCalc = Math.round((tsFim - tsInicio) / 60000);
      // Recalcula sempre pelos horários reais de início e fim (sem usar duração antiga travada)
      if (diffCalc > 0 && diffCalc <= 960) {
        const divisao = dividirSonoDiaNoite(tsInicio, tsFim);
        blocos.push({
          dataCredito: despertarPar.data,
          tsInicio,
          tsFim,
          duracao: divisao.total,
          minutosDiurno: divisao.minutosDiurno,
          minutosNoturno: divisao.minutosNoturno,
          ehNoturno: divisao.minutosNoturno >= divisao.minutosDiurno
        });
      }
    } else if (atual.duracaoMinutos > 0) {
      const tsFimEstimado = tsInicio + atual.duracaoMinutos * 60000;
      const divisao = dividirSonoDiaNoite(tsInicio, tsFimEstimado);
      blocos.push({
        dataCredito: atual.data,
        tsInicio,
        tsFim: tsFimEstimado,
        duracao: divisao.total,
        minutosDiurno: divisao.minutosDiurno,
        minutosNoturno: divisao.minutosNoturno,
        ehNoturno: divisao.minutosNoturno >= divisao.minutosDiurno
      });
    }
  }

  return blocos;
}

function calcularMetricasDia(alvoDia) {
  const dataStr = typeof alvoDia === "string"
    ? alvoDia
    : (alvoDia[0]?.data || dataLocal(new Date()));

  const listaDia = registros.filter(r => r.data === dataStr);
  const mamadas = listaDia.filter(r => r.evento === "Mamou").length;
  const fraldas = listaDia.filter(r =>
    r.evento === "Xixi" || r.evento === "Cocô" || r.evento === "Xixi + Cocô"
  ).length;

  const blocosDia = extrairBlocosSonoCompletos().filter(b => b.dataCredito === dataStr);
  const sonoNoturnoMin = blocosDia.reduce((acc, b) => acc + b.minutosNoturno, 0);
  const sonoDiurnoMin = blocosDia.reduce((acc, b) => acc + b.minutosDiurno, 0);
  const totalMinutosSono = sonoNoturnoMin + sonoDiurnoMin;

  const qtdDormiuDia = listaDia.filter(r => ehEventoDormir(r.evento)).length;
  const qtdSono = Math.max(blocosDia.length, qtdDormiuDia);

  return {
    mamadas,
    fraldas,
    qtdSono,
    totalMinutosSono,
    sonoDiurnoMin,
    sonoNoturnoMin
  };
}

function calcularMetricasDia(alvoDia) {
  const dataStr = typeof alvoDia === "string"
    ? alvoDia
    : (alvoDia[0]?.data || dataLocal(new Date()));

  const listaDia = registros.filter(r => r.data === dataStr);
  const mamadas = listaDia.filter(r => r.evento === "Mamou").length;
  const fraldas = listaDia.filter(r =>
    r.evento === "Xixi" || r.evento === "Cocô" || r.evento === "Xixi + Cocô"
  ).length;

  const blocosDia = extrairBlocosSonoCompletos().filter(b => b.dataCredito === dataStr);
  const sonoNoturnoMin = blocosDia.filter(b => b.ehNoturno).reduce((acc, b) => acc + b.duracao, 0);
  const sonoDiurnoMin = blocosDia.filter(b => !b.ehNoturno).reduce((acc, b) => acc + b.duracao, 0);
  const totalMinutosSono = sonoNoturnoMin + sonoDiurnoMin;

  // Quantidade de sonos iniciados ou concluídos no dia
  const qtdDormiuDia = listaDia.filter(r => ehEventoDormir(r.evento)).length;
  const qtdSono = Math.max(blocosDia.length, qtdDormiuDia);

  return {
    mamadas,
    fraldas,
    qtdSono,
    totalMinutosSono,
    sonoDiurnoMin,
    sonoNoturnoMin
  };
}

function calcularPadroesCalibradosBebe() {
  const params = parametrosFase[selectFase.value];
  const todosOrdenados = [...registros].sort((a, b) => (a.timestamp || a.id) - (b.timestamp || b.id));
  const blocosSono = extrairBlocosSonoCompletos();

  // 1. Janelas de sono reais (Acordou -> Dormiu durante o dia)
  const janelasReais = [];
  for (let i = 0; i < todosOrdenados.length - 1; i++) {
    const r1 = todosOrdenados[i];
    if (!ehEventoDespertar(r1.evento)) continue;

    for (let j = i + 1; j < todosOrdenados.length; j++) {
      const r2 = todosOrdenados[j];
      if (ehEventoDespertar(r2.evento)) break;
      if (ehEventoDormir(r2.evento)) {
        const diffMin = Math.round(((r2.timestamp || r2.id) - (r1.timestamp || r1.id)) / 60000);
        if (diffMin >= 25 && diffMin <= 240) {
          janelasReais.push(diffMin);
        }
        break;
      }
    }
  }

  const calibradoSono = janelasReais.length >= 3;
  const mediaJanelaMin = calibradoSono
    ? Math.round(janelasReais.reduce((a, b) => a + b, 0) / janelasReais.length)
    : Math.round((params.janelaMin + params.janelaMax) / 2);

  // Mistura suave (70% padrão real do bebê + 30% referência da idade) para segurança
  const baseCalibrada = calibradoSono
    ? Math.round(mediaJanelaMin * 0.7 + ((params.janelaMin + params.janelaMax) / 2) * 0.3)
    : Math.round((params.janelaMin + params.janelaMax) / 2);

  const janelaCalibradaMin = calibradoSono ? Math.max(30, baseCalibrada - 10) : params.janelaMin;
  const janelaCalibradaMax = calibradoSono ? baseCalibrada + 10 : params.janelaMax;

  // 2. Intervalos reais entre mamadas
  const mamadas = todosOrdenados.filter(r => r.evento === "Mamou");
  const intervalosMamada = [];
  for (let i = 1; i < mamadas.length; i++) {
    const diff = Math.round(((mamadas[i].timestamp || mamadas[i].id) - (mamadas[i - 1].timestamp || mamadas[i - 1].id)) / 60000);
    if (diff >= 45 && diff <= 360) intervalosMamada.push(diff);
  }
  const calibradoMamada = intervalosMamada.length >= 3;
  const mediaIntervaloMamadaMin = calibradoMamada
    ? Math.round(intervalosMamada.reduce((a, b) => a + b, 0) / intervalosMamada.length)
    : Math.round((params.mamadaMin + params.mamadaMax) / 2);

  // 3. Maior bloco de sono noturno e melhor horário para dormir
  const blocosNoturnos = blocosSono.filter(b => b.ehNoturno && b.duracao > 0);
  let maiorBlocoNoturnoMin = 0;
  let melhorHorarioNoturno = "";

  if (blocosNoturnos.length > 0) {
    const ordenadosNoturnos = [...blocosNoturnos].sort((a, b) => b.duracao - a.duracao);
    maiorBlocoNoturnoMin = ordenadosNoturnos[0].duracao;
    const dtInicioMelhor = new Date(ordenadosNoturnos[0].tsInicio);
    melhorHorarioNoturno = formatarHora(dtInicioMelhor);
  }

  // 4. Médias de sono diurno vs noturno nos dias com registro
  const diasUnicos = [...new Set(registros.map(r => r.data))];
  const qtdDias = Math.max(1, diasUnicos.length);
 const totalDiurnoGeral = blocosSono.reduce((a, b) => a + (b.minutosDiurno || 0), 0);
  const totalNoturnoGeral = blocosSono.reduce((a, b) => a + (b.minutosNoturno || 0), 0);
  return {
    calibradoSono,
    amostrasSono: janelasReais.length,
    mediaJanelaMin,
    janelaCalibradaMin,
    janelaCalibradaMax,
    calibradoMamada,
    amostrasMamada: intervalosMamada.length,
    mediaIntervaloMamadaMin,
    maiorBlocoNoturnoMin,
    melhorHorarioNoturno,
    mediaSonoDiurnoDia: Math.round(totalDiurnoGeral / qtdDias),
    mediaSonoNoturnoDia: Math.round(totalNoturnoGeral / qtdDias),
    diasAnalisados: diasUnicos.length
  };
}

function renderizarCardCalibracao(padroes) {
  const pagResumos = document.getElementById("pagina-resumos");
  if (!pagResumos) return;

  let card = document.getElementById("cardCalibracaoPadroes");
  if (!card) {
    card = document.createElement("div");
    card.id = "cardCalibracaoPadroes";
    card.className = "card-config";
    card.style.marginTop = "16px";
    pagResumos.appendChild(card);
  }

  const nome = perfilBebe.nome || "o bebê";
  const statusBadge = padroes.calibradoSono
    ? `<span class="medida-pill idade-pill">Calibrado (${padroes.diasAnalisados} ${padroes.diasAnalisados === 1 ? "dia" : "dias"})</span>`
    : `<span class="medida-pill">Aprendendo ritmo (${padroes.amostrasSono}/3 janelas)</span>`;

  card.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
      <span class="etiqueta" style="margin:0;">CALIBRAÇÃO E PADRÕES DE ${nome.toUpperCase()}</span>
      ${statusBadge}
    </div>
    <p style="font-size:12px; color:var(--cinza); margin-bottom:12px;">
      Levantamento automático do ritmo real de ${nome} comparado com a referência da idade (19h–06h = Noturno | 06h–19h = Diurno):
    </p>
    <div class="grid-calibracao-padroes">
      <div class="item-padrao-box">
        <small>Janela de sono real</small>
        <strong>${padroes.calibradoSono ? formatarDuracao(padroes.mediaJanelaMin) : "Coletando..."}</strong>
        <span>Faixa calibrada: ${padroes.janelaCalibradaMin}–${padroes.janelaCalibradaMax} min</span>
      </div>
      <div class="item-padrao-box">
        <small>Média Sono Diurno / Noturno</small>
        <strong>${formatarDuracao(padroes.mediaSonoDiurnoDia)} / ${formatarDuracao(padroes.mediaSonoNoturnoDia)}</strong>
        <span>Dia vs. Noite por dia</span>
      </div>
      <div class="item-padrao-box">
        <small>Maior bloco à noite</small>
        <strong>${padroes.maiorBlocoNoturnoMin > 0 ? formatarDuracao(padroes.maiorBlocoNoturnoMin) : "--"}</strong>
        <span>${padroes.melhorHorarioNoturno ? `Dormindo às ${padroes.melhorHorarioNoturno}` : "Aguardando registros noturnos"}</span>
      </div>
      <div class="item-padrao-box">
        <small>Ritmo real de mamadas</small>
        <strong>${padroes.calibradoMamada ? `A cada ${formatarDuracao(padroes.mediaIntervaloMamadaMin)}` : "Coletando..."}</strong>
        <span>${padroes.amostrasMamada} intervalos analisados</span>
      </div>
    </div>
  `;
}

function obterHistoricoUltimos7Dias() {
  const hoje = new Date();
  const dias = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(hoje);
    d.setDate(hoje.getDate() - i);
    const dStr = dataLocal(d);
    const metricas = calcularMetricasDia(dStr);
    dias.push({
      dataStr: dStr,
      labelDia: d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", ""),
      ...metricas
    });
  }
  return dias;
}

function renderizarGraficosSemana(diasSemana) {
  const container = document.getElementById("graficosSemanaContainer");
  if (!container) return;

  const maxSono = Math.max(60, ...diasSemana.map(d => d.totalMinutosSono));
  const maxMamada = Math.max(4, ...diasSemana.map(d => d.mamadas));
  const maxFralda = Math.max(4, ...diasSemana.map(d => d.fraldas));

  const criarCardGrafico = (titulo, corClasse, itens) => `
    <div class="grafico-card">
      <div class="grafico-card-topo">
        <strong>${titulo}</strong>
      </div>
      <div class="grafico-barras-area">
        ${itens.map(item => `
          <div class="grafico-coluna">
            <span class="grafico-val">${item.valTexto}</span>
            <div class="grafico-trilho">
              <div class="grafico-barra ${corClasse} ${item.pct === 0 ? "vazia" : ""}" style="height:${Math.max(8, item.pct)}%"></div>
            </div>
            <span class="grafico-dia">${item.labelDia}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  const cardSono = criarCardGrafico(
    "Sono total por dia",
    "cor-sono",
    diasSemana.map(d => ({
      labelDia: d.labelDia,
      valTexto: d.totalMinutosSono >= 60 ? `${Math.round(d.totalMinutosSono / 60)}h` : `${d.totalMinutosSono}m`,
      pct: Math.round((d.totalMinutosSono / maxSono) * 100)
    }))
  );

  const cardMamadas = criarCardGrafico(
    "Mamadas por dia",
    "cor-mamada",
    diasSemana.map(d => ({
      labelDia: d.labelDia,
      valTexto: `${d.mamadas}`,
      pct: Math.round((d.mamadas / maxMamada) * 100)
    }))
  );

  const cardFraldas = criarCardGrafico(
    "Fraldas por dia",
    "cor-fralda",
    diasSemana.map(d => ({
      labelDia: d.labelDia,
      valTexto: `${d.fraldas}`,
      pct: Math.round((d.fraldas / maxFralda) * 100)
    }))
  );

  container.innerHTML = cardSono + cardMamadas + cardFraldas;
}

function atualizarPrevisoes(registrosHoje) {
  const painel = document.getElementById("painelPrevisao");
  const statusEl = document.getElementById("statusAtual");
  const tituloEl = document.getElementById("tituloPrevisao");
  const detalheEl = document.getElementById("detalhePrevisao");
  const prevSonoEl = document.getElementById("prevSono");
  const prevMamadaEl = document.getElementById("prevMamada");

  const params = parametrosFase[selectFase.value];
  const padroes = calcularPadroesCalibradosBebe();
  const agora = Date.now();
  const nomeBebe = perfilBebe.nome || "O bebê";

  if (registrosHoje.length === 0) {
    painel.classList.remove("alerta");
    statusEl.textContent = "Aguardando 1º registro";
    tituloEl.textContent = `Registre o primeiro momento de ${nomeBebe} hoje`;
    detalheEl.textContent = "Toque em Acordou, Dormiu ou Mamou para calcularmos as próximas janelas.";
    prevSonoEl.textContent = "--:--";
    prevMamadaEl.textContent = "--:--";
    return;
  }

  const ordenados = [...registrosHoje].sort((a, b) => (a.timestamp || a.id) - (b.timestamp || b.id));

  const ultimaMamada = [...ordenados].reverse().find(r => r.evento === "Mamou");
  if (ultimaMamada) {
    const tsMamada = ultimaMamada.timestamp || ultimaMamada.id;
    const minDesdeMamada = Math.round((agora - tsMamada) / 60000);
    const minInt = padroes.calibradoMamada ? Math.max(60, padroes.mediaIntervaloMamadaMin - 15) : params.mamadaMin;
    const maxInt = padroes.calibradoMamada ? padroes.mediaIntervaloMamadaMin + 15 : params.mamadaMax;
    const proxMin = formatarHora(somarMinutos(tsMamada, minInt));
    const proxMax = formatarHora(somarMinutos(tsMamada, maxInt));
    prevMamadaEl.textContent = `${proxMin} – ${proxMax}`;

    const sugEl = document.getElementById("sugestaoMama");
    const mamaUltima = detectarMamaRegistro(ultimaMamada);
    if (mamaUltima === "Mama Esquerda") {
      sugEl.textContent = "Sugestão: Mama Direita (última foi Esquerda)";
    } else if (mamaUltima === "Mama Direita") {
      sugEl.textContent = "Sugestão: Mama Esquerda (última foi Direita)";
    } else {
      sugEl.textContent = `Última mamada há ${formatarDuracao(minDesdeMamada)}`;
    }
  } else {
    prevMamadaEl.textContent = "Sem mamada hoje";
  }

  const ultimoSono = [...ordenados].reverse().find(r => ehEventoDormir(r.evento) || ehEventoDespertar(r.evento));

  if (ultimoSono && ehEventoDormir(ultimoSono.evento)) {
    const tsDormiu = ultimoSono.timestamp || ultimoSono.id;
    const dormindoHa = Math.max(0, Math.round((agora - tsDormiu) / 60000));
    const previsaoAcordar = formatarHora(somarMinutos(tsDormiu, params.sonecaMedia));
    const ehNoturno = ultimoSono.tipoSono === "Sono noturno" || ehHorarioNoturno(new Date(tsDormiu));

    painel.classList.remove("alerta");
    statusEl.textContent = ehNoturno ? "Em sono noturno agora" : "Dormindo agora";
    tituloEl.textContent = `${nomeBebe} está dormindo há ${formatarDuracao(dormindoHa)}`;
    detalheEl.textContent = ehNoturno
      ? "Bloco de sono noturno em andamento. Toque em 'Acordou' quando despertar."
      : `Ciclo médio de soneca nesta fase: ~${params.sonecaMedia} min. Toque em 'Acordou' quando despertar.`;
    prevSonoEl.textContent = ehNoturno ? "Sono noturno" : `Acordar ~${previsaoAcordar}`;
  } else {
    const refAcordado = ultimoSono && ehEventoDespertar(ultimoSono.evento) ? ultimoSono : ordenados[0];
    const tsAcordado = refAcordado.timestamp || refAcordado.id;
    const acordadoHa = Math.max(0, Math.round((agora - tsAcordado) / 60000));
    const jMin = padroes.janelaCalibradaMin;
    const jMax = padroes.janelaCalibradaMax;
    const janelaInicio = formatarHora(somarMinutos(tsAcordado, jMin));
    const janelaFim = formatarHora(somarMinutos(tsAcordado, jMax));

    prevSonoEl.textContent = `${janelaInicio} – ${janelaFim}`;

    if (acordadoHa > jMax) {
      painel.classList.add("alerta");
      statusEl.textContent = padroes.calibradoSono ? "Hora da soneca (ritmo dele)!" : "Hora da soneca!";
      tituloEl.textContent = `${nomeBebe} está acordado há ${formatarDuracao(acordadoHa)}`;
      detalheEl.textContent = `Já passou da janela ${padroes.calibradoSono ? "calibrada" : "ideal"} (${jMax} min). Ambiente calmo agora ajuda a evitar irritação.`;
    } else if (acordadoHa >= jMin) {
      painel.classList.remove("alerta");
      statusEl.textContent = "Janela de sono aberta";
      tituloEl.textContent = `Acordado há ${formatarDuracao(acordadoHa)} — momento ideal`;
      detalheEl.textContent = "Observe sinais de sono (bocejos, olhar parado ou esfregar os olhinhos).";
    } else {
      const faltaMin = jMin - acordadoHa;
      painel.classList.remove("alerta");
      statusEl.textContent = padroes.calibradoSono ? "Acordado (janela calibrada)" : "Acordado e ativo";
      tituloEl.textContent = `Acordado há ${formatarDuracao(acordadoHa)}`;
      detalheEl.textContent = `Próxima janela de sono começa em cerca de ${formatarDuracao(faltaMin)}.`;
    }
  }
}

function atualizarTela() {
  const hojeStr = dataLocal(new Date());
  const ehHoje = dataSelecionada === hojeStr;

  const nome = perfilBebe.nome;
  const idadeAtualObj = calcularIdadeMesesDias(perfilBebe.nascimento, hojeStr);
  const coracaoHtml = `<span class="coracao-inline">${renderIcon("coracao")}</span>`;

  document.getElementById("saudacaoTopo").innerHTML = nome
    ? `Rotina de ${nome} ${coracaoHtml}`
    : `Olá, mamãe! ${coracaoHtml}`;
  document.getElementById("sidebarNomeBebe").textContent = idadeAtualObj
    ? `${nome || "Bebê"} • ${idadeAtualObj.texto}`
    : (nome ? `Rotina de ${nome}` : "Rotina do bebê");

  const dataHojeObj = new Date();
  const textoHojeFormatado = dataHojeObj.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
  const dataCapitalizada = textoHojeFormatado.charAt(0).toUpperCase() + textoHojeFormatado.slice(1);
  document.getElementById("subtituloDataHoje").textContent = idadeAtualObj
    ? `${dataCapitalizada} • ${idadeAtualObj.texto} de vida`
    : dataCapitalizada;

  const registrosHoje = registros.filter(r => r.data === hojeStr);
  document.getElementById("historicoHoje").innerHTML = montarListaRegistros(registrosHoje);

  const diasSemana = obterHistoricoUltimos7Dias();
  const diasComDados = diasSemana.filter(d => d.mamadas > 0 || d.totalMinutosSono > 0 || d.fraldas > 0);
  const divisorMedia = Math.max(1, diasComDados.length);

  const mediaMamadas7d = (diasComDados.reduce((acc, d) => acc + d.mamadas, 0) / divisorMedia).toFixed(1).replace(".0", "");
  const mediaSonoMin7d = Math.round(diasComDados.reduce((acc, d) => acc + d.totalMinutosSono, 0) / divisorMedia);
  const mediaFraldas7d = (diasComDados.reduce((acc, d) => acc + d.fraldas, 0) / divisorMedia).toFixed(1).replace(".0", "");

  const metricasHoje = calcularMetricasDia(hojeStr);
  document.getElementById("hojeMamadas").textContent = metricasHoje.mamadas;
  document.getElementById("hojeSono").textContent = formatarDuracao(metricasHoje.totalMinutosSono);
  document.getElementById("hojeSonoQtd").innerHTML = `
    <span>${metricasHoje.qtdSono} ${metricasHoje.qtdSono === 1 ? "sono" : "sonos"}</span>
    <span class="sono-split-badge">Dia: ${formatarDuracao(metricasHoje.sonoDiurnoMin)} • Noite: ${formatarDuracao(metricasHoje.sonoNoturnoMin)}</span>
  `;
  document.getElementById("hojeFraldas").textContent = metricasHoje.fraldas;

  document.getElementById("hojeMediaMamadas").textContent = diasComDados.length ? `Média 7d: ${mediaMamadas7d}/dia` : "Média 7d: --";
  document.getElementById("hojeMediaSono").textContent = diasComDados.length ? `Média 7d: ${formatarDuracao(mediaSonoMin7d)}` : "Média 7d: --";
  document.getElementById("hojeMediaFraldas").textContent = diasComDados.length ? `Média 7d: ${mediaFraldas7d}/dia` : "Média 7d: --";

  renderizarRemediosRapido();
  atualizarPrevisoes(registrosHoje);
  atualizarLembreteHome();
  atualizarNotificacoes(registrosHoje);
  atualizarInterfaceClima();

  const dataExibidaObj = parseDataLocal(dataSelecionada);
  const opcoesData = { weekday: "long", day: "numeric", month: "long" };
  document.getElementById("dataHoje").textContent = ehHoje
    ? `Hoje, ${dataExibidaObj.toLocaleDateString("pt-BR", { day: "numeric", month: "short" })}`
    : dataExibidaObj.toLocaleDateString("pt-BR", opcoesData);
  document.getElementById("voltarHoje").style.display = ehHoje ? "none" : "inline-block";

  const registrosData = registros.filter(r => r.data === dataSelecionada);
  const metricasData = calcularMetricasDia(dataSelecionada);

  document.getElementById("totalMamadas").textContent = metricasData.mamadas;
  document.getElementById("totalFraldas").textContent = metricasData.fraldas;
  document.getElementById("totalSono").textContent = metricasData.qtdSono;
  document.getElementById("tempoSonoTotal").innerHTML = `
    ${formatarDuracao(metricasData.totalMinutosSono)} total<br>
    <span class="sono-split-badge">Diurno: ${formatarDuracao(metricasData.sonoDiurnoMin)} • Noturno: ${formatarDuracao(metricasData.sonoNoturnoMin)}</span>
  `;

  document.getElementById("mediaSemMamadas").textContent = diasComDados.length ? `Média 7d: ${mediaMamadas7d}/dia` : "Média 7d: --";
  document.getElementById("mediaSemSono").textContent = diasComDados.length ? `Média 7d: ${formatarDuracao(mediaSonoMin7d)}` : "Média 7d: --";
  document.getElementById("mediaSemFraldas").textContent = diasComDados.length ? `Média 7d: ${mediaFraldas7d}/dia` : "Média 7d: --";

  renderizarGraficosSemana(diasSemana);
  renderizarCardCalibracao(calcularPadroesCalibradosBebe());

  const qtdRegEl = document.getElementById("qtdRegistrosDataLabel");
  if (qtdRegEl) qtdRegEl.textContent = registrosData.length;
  document.getElementById("historicoData").innerHTML = montarListaRegistros(registrosData);

  renderizarAgenda();
  renderizarSaude();
}

// ==========================================
// MÓDULO: SAÚDE & CRESCIMENTO (CONSULTAS, EDIÇÃO E VACINAS)
// ==========================================
function formatarPesoKgGramas(pesoKgDecimal) {
  if (pesoKgDecimal == null || isNaN(pesoKgDecimal)) return "--";
  const totalGramas = Math.round(Number(pesoKgDecimal) * 1000);
  const kg = Math.floor(totalGramas / 1000);
  const g = totalGramas % 1000;
  if (kg === 0) return `${g} g`;
  if (g === 0) return `${kg} kg`;
  return `${kg} kg ${g} g`;
}

function extrairKgGramasDeDecimal(pesoKgDecimal) {
  if (pesoKgDecimal == null || isNaN(pesoKgDecimal)) return { kg: "", g: "" };
  const totalGramas = Math.round(Number(pesoKgDecimal) * 1000);
  return {
    kg: Math.floor(totalGramas / 1000),
    g: totalGramas % 1000
  };
}

function converterKgGramasParaDecimal(kgStr, gStr) {
  if (kgStr === "" && gStr === "") return null;
  const kgNum = kgStr !== "" ? Math.max(0, parseInt(kgStr, 10) || 0) : 0;
  const gNum = gStr !== "" ? Math.max(0, parseInt(gStr, 10) || 0) : 0;
  return Number(((kgNum * 1000 + gNum) / 1000).toFixed(3));
}

function inicializarFormSaude() {
  const inputConsData = document.getElementById("consData");
  if (inputConsData && !inputConsData.value) {
    inputConsData.value = dataLocal(new Date());
  }

  const formConsulta = document.getElementById("formConsultaPediatra");
  if (formConsulta) {
    formConsulta.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = document.getElementById("consData").value;
      const kgVal = document.getElementById("consPesoKg").value;
      const gVal = document.getElementById("consPesoGramas").value;
      const altura = document.getElementById("consAltura").value ? Number(document.getElementById("consAltura").value) : null;
      const pc = document.getElementById("consPc").value ? Number(document.getElementById("consPc").value) : null;
      const obs = document.getElementById("consObs").value.trim();
      const proxRetorno = document.getElementById("consProximoRetorno").value;
      const retornoHora = document.getElementById("consRetornoHora").value;

      if (!data) return;

      const pesoTotalKg = converterKgGramasParaDecimal(kgVal, gVal);

      consultasSaude.push({
        id: Date.now() + Math.floor(Math.random() * 999),
        data,
        peso: pesoTotalKg,
        altura,
        pc,
        obs
      });

      if (proxRetorno) {
        const nomeBebe = perfilBebe.nome || "Bebê";
        compromissos.push({
          id: Date.now() + Math.floor(Math.random() * 999) + 1,
          quem: "bebe",
          data: proxRetorno,
          hora: retornoHora || "",
          repeticao: "unico",
          titulo: `Retorno Pediatra (${nomeBebe})`,
          obs: "Agendado na consulta anterior"
        });
      }

      document.getElementById("consPesoKg").value = "";
      document.getElementById("consPesoGramas").value = "";
      document.getElementById("consAltura").value = "";
      document.getElementById("consPc").value = "";
      document.getElementById("consObs").value = "";
      document.getElementById("consProximoRetorno").value = "";
      document.getElementById("consRetornoHora").value = "";

      salvar();
      atualizarTela();
    });
  }
}

function alternarEdicaoConsulta(id) {
  editandoConsultaId = String(editandoConsultaId) === String(id) ? null : id;
  renderizarSaude();
}

function salvarEdicaoConsulta(id) {
  const cons = consultasSaude.find(c => String(c.id) === String(id));
  if (!cons) return;

  const novaData = document.getElementById(`edit-cons-data-${id}`)?.value;
  const kgVal = document.getElementById(`edit-cons-kg-${id}`)?.value ?? "";
  const gVal = document.getElementById(`edit-cons-g-${id}`)?.value ?? "";
  const altVal = document.getElementById(`edit-cons-alt-${id}`)?.value ?? "";
  const pcVal = document.getElementById(`edit-cons-pc-${id}`)?.value ?? "";
  const obsVal = document.getElementById(`edit-cons-obs-${id}`)?.value.trim() ?? "";

  if (!novaData) return;

  cons.data = novaData;
  cons.peso = converterKgGramasParaDecimal(kgVal, gVal);
  cons.altura = altVal !== "" ? Number(altVal) : null;
  cons.pc = pcVal !== "" ? Number(pcVal) : null;
  cons.obs = obsVal;

  editandoConsultaId = null;
  salvar();
  atualizarTela();
}

function removerConsultaSaude(id) {
  if (confirm("Remover esta consulta do histórico de crescimento?")) {
    consultasSaude = consultasSaude.filter(c => String(c.id) !== String(id));
    if (String(editandoConsultaId) === String(id)) editandoConsultaId = null;
    salvar();
    atualizarTela();
  }
}

function atualizarDataVacina(idVacina, novaData) {
  const vac = vacinasBebe.find(v => v.id === idVacina);
  if (!vac) return;
  vac.dataAgendada = novaData;

  const idAgendaVacina = `agenda-vac-${idVacina}`;
  compromissos = compromissos.filter(c => c.id !== idAgendaVacina);

  if (novaData && !vac.aplicada) {
    const nomeBebe = perfilBebe.nome || "Bebê";
    compromissos.push({
      id: idAgendaVacina,
      quem: "bebe",
      data: novaData,
      hora: "",
      repeticao: "unico",
      titulo: `Vacina (${vac.idade}) - ${nomeBebe}`,
      obs: vac.doses
    });
  }

  salvar();
  atualizarTela();
}

function alternarVacinaAplicada(idVacina) {
  const vac = vacinasBebe.find(v => v.id === idVacina);
  if (!vac) return;

  vac.aplicada = !vac.aplicada;
  const hojeStr = dataLocal(new Date());

  if (vac.aplicada) {
    vac.dataAplicada = vac.dataAgendada || hojeStr;
    compromissos = compromissos.filter(c => c.id !== `agenda-vac-${idVacina}`);
  } else {
    vac.dataAplicada = "";
    if (vac.dataAgendada) {
      atualizarDataVacina(idVacina, vac.dataAgendada);
      return;
    }
  }

  salvar();
  atualizarTela();
}

function renderizarSaude() {
  const pesoEl = document.getElementById("saudePesoAtual");
  if (!pesoEl) return;

  const hojeStr = dataLocal(new Date());
  const idadeHoje = calcularIdadeMesesDias(perfilBebe.nascimento, hojeStr);

  // Atualiza subtítulo da página Saúde com a idade atual do bebê se houver data de nascimento
  const subSaude = document.querySelector("#pagina-saude .topo p");
  if (subSaude) {
    const nome = perfilBebe.nome || "do bebê";
    subSaude.textContent = idadeHoje
      ? `Idade atual ${perfilBebe.nome ? `de ${perfilBebe.nome}` : "do bebê"}: ${idadeHoje.texto}. Acompanhe peso, tamanho, consultas e vacinas.`
      : `Acompanhe peso, tamanho, consultas com o pediatra e o calendário de vacinas ${nome}.`;
  }

  const ordenadas = [...consultasSaude].sort((a, b) => b.data.localeCompare(a.data));

  const comPeso = ordenadas.filter(c => c.peso != null);
  const comAltura = ordenadas.filter(c => c.altura != null);
  const comPc = ordenadas.filter(c => c.pc != null);

  pesoEl.textContent = comPeso[0] ? formatarPesoKgGramas(comPeso[0].peso) : "--";
  if (comPeso.length >= 2) {
    const diffGramas = Math.round((comPeso[0].peso - comPeso[1].peso) * 1000);
    const sinal = diffGramas >= 0 ? "+" : "-";
    const absG = Math.abs(diffGramas);
    const textoDiff = absG >= 1000
      ? `${sinal}${Math.floor(absG / 1000)} kg ${absG % 1000} g`
      : `${sinal}${absG} g`;
    document.getElementById("saudePesoDiff").textContent = `${textoDiff} desde a última`;
  } else if (comPeso.length === 1) {
    document.getElementById("saudePesoDiff").textContent = `Em ${parseDataLocal(comPeso[0].data).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}`;
  } else {
    document.getElementById("saudePesoDiff").textContent = "Aguardando 1ª medida";
  }

  document.getElementById("saudeAlturaAtual").textContent = comAltura[0] ? `${comAltura[0].altura} cm` : "-- cm";
  if (comAltura.length >= 2) {
    const diff = (comAltura[0].altura - comAltura[1].altura).toFixed(1);
    document.getElementById("saudeAlturaDiff").textContent = `${diff >= 0 ? "+" : ""}${diff} cm desde a última`;
  } else if (comAltura.length === 1) {
    document.getElementById("saudeAlturaDiff").textContent = `Em ${parseDataLocal(comAltura[0].data).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}`;
  } else {
    document.getElementById("saudeAlturaDiff").textContent = "Aguardando 1ª medida";
  }

  document.getElementById("saudePcAtual").textContent = comPc[0] ? `${comPc[0].pc} cm` : "-- cm";
  if (comPc.length >= 2) {
    const diff = (comPc[0].pc - comPc[1].pc).toFixed(1);
    document.getElementById("saudePcDiff").textContent = `${diff >= 0 ? "+" : ""}${diff} cm desde a última`;
  } else if (comPc.length === 1) {
    document.getElementById("saudePcDiff").textContent = `Em ${parseDataLocal(comPc[0].data).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}`;
  } else {
    document.getElementById("saudePcDiff").textContent = "Aguardando 1ª medida";
  }

  const proxVac = vacinasBebe.find(v => !v.aplicada);
  const proxVacTit = document.getElementById("saudeProxVacinaTitulo");
  const proxVacData = document.getElementById("saudeProxVacinaData");
  if (proxVac) {
    proxVacTit.textContent = proxVac.idade;
    proxVacData.textContent = proxVac.dataAgendada
      ? `Agendada: ${parseDataLocal(proxVac.dataAgendada).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}`
      : "Defina a data abaixo";
  } else {
    proxVacTit.textContent = "Em dia!";
    proxVacData.textContent = "Todas as doses registradas";
  }

  const listaConsEl = document.getElementById("listaConsultasSaude");
  if (ordenadas.length === 0) {
    listaConsEl.innerHTML = `
      <div class="vazio">
        <span class="vazio-ico">${renderIcon("balanca")}</span>
        <p>Nenhuma consulta ou medida registrada ainda. Preencha o formulário acima após visitar o pediatra!</p>
      </div>
    `;
  } else {
    listaConsEl.innerHTML = ordenadas.map(c => {
      const dataFmt = parseDataLocal(c.data).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
      const idadeNaConsulta = calcularIdadeMesesDias(perfilBebe.nascimento, c.data);
      const estaEditando = String(editandoConsultaId) === String(c.id);
      const { kg, g } = extrairKgGramasDeDecimal(c.peso);

      const badges = [];
      if (idadeNaConsulta) badges.push(`<span class="medida-pill idade-pill">${idadeNaConsulta.texto}</span>`);
      if (c.peso != null) badges.push(`<span class="medida-pill">Peso: ${formatarPesoKgGramas(c.peso)}</span>`);
      if (c.altura != null) badges.push(`<span class="medida-pill">Tamanho: ${c.altura} cm</span>`);
      if (c.pc != null) badges.push(`<span class="medida-pill">PC: ${c.pc} cm</span>`);

      return `
        <div class="registro">
          <div class="registro-icone">${renderIcon("coracao")}</div>
          <div class="registro-info">
            <strong>Consulta • ${dataFmt}</strong>
            ${badges.length > 0 ? `<div class="consulta-medidas-badges">${badges.join("")}</div>` : ""}
            <small>${c.obs || "Sem observações registradas"}</small>
          </div>
          <div class="registro-acoes">
            <button type="button" class="btn-editar-hora" title="Editar medidas e data" onclick="alternarEdicaoConsulta('${c.id}')">${renderIcon("editar")}</button>
            <button type="button" class="btn-remover" title="Excluir consulta" onclick="removerConsultaSaude('${c.id}')">×</button>
          </div>

          ${estaEditando ? `
            <div class="editor-completo-box">
              <div class="editor-consulta-grid">
                <div class="campo-mini-edit">
                  <label>Data:</label>
                  <input type="date" id="edit-cons-data-${c.id}" value="${c.data}">
                </div>
                <div class="campo-mini-edit">
                  <label>Quilos (kg):</label>
                  <input type="number" id="edit-cons-kg-${c.id}" step="1" min="0" max="40" value="${kg}" placeholder="kg">
                </div>
                <div class="campo-mini-edit">
                  <label>Gramas (g):</label>
                  <input type="number" id="edit-cons-g-${c.id}" step="1" min="0" max="999" value="${g}" placeholder="g">
                </div>
                <div class="campo-mini-edit">
                  <label>Tamanho (cm):</label>
                  <input type="number" id="edit-cons-alt-${c.id}" step="0.1" min="30" max="130" value="${c.altura ?? ""}" placeholder="cm">
                </div>
                <div class="campo-mini-edit">
                  <label>PC (cm):</label>
                  <input type="number" id="edit-cons-pc-${c.id}" step="0.1" min="25" max="60" value="${c.pc ?? ""}" placeholder="cm">
                </div>
              </div>
              <div class="editor-linha-campos">
                <input type="text" id="edit-cons-obs-${c.id}" value="${escaparHtmlAttr(c.obs)}" placeholder="Observações do pediatra...">
                <button type="button" class="btn-salvar-hora" onclick="salvarEdicaoConsulta('${c.id}')">Salvar</button>
                <button type="button" class="btn-cancelar-hora" onclick="alternarEdicaoConsulta('${c.id}')">×</button>
              </div>
            </div>
          ` : ""}
        </div>
      `;
    }).join("");
  }

  const listaVacEl = document.getElementById("listaVacinasSaude");
  listaVacEl.innerHTML = vacinasBebe.map(v => {
    const statusClasse = v.aplicada ? "ok" : (v.dataAgendada ? "agendada" : "pendente");
    const statusTexto = v.aplicada
      ? `Aplicada${v.dataAplicada ? ` (${parseDataLocal(v.dataAplicada).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })})` : ""}`
      : (v.dataAgendada ? "Agendada" : "Pendente");

    return `
      <div class="vacina-card ${v.aplicada ? "aplicada" : (v.dataAgendada ? "agendada" : "")}">
        <div>
          <div class="vacina-card-topo">
            <span class="vacina-idade-badge">${v.idade}</span>
            <span class="vacina-status-pill ${statusClasse}">${statusTexto}</span>
          </div>
          <strong style="display:block; font-size:14px; margin-top:8px;">${v.titulo}</strong>
          <p class="vacina-doses-desc" style="margin-top:3px;">${v.doses}</p>
        </div>

        <div class="vacina-controles">
          <label style="font-size:11px; color:var(--cinza); font-weight:600;">Data:</label>
          <input type="date" value="${v.dataAgendada || ""}" onchange="atualizarDataVacina('${v.id}', this.value)">
          <button type="button" class="btn-vacina-aplicar ${v.aplicada ? "ativo" : ""}" onclick="alternarVacinaAplicada('${v.id}')">
            ${v.aplicada ? `${renderIcon("check")} Aplicada` : "Marcar aplicada"}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

inicializarFormSaude();

// ==========================================
// EXPORTAR E IMPORTAR BACKUP (JSON)
// ==========================================
document.getElementById("btnExportar").addEventListener("click", () => {
  const backup = {
    versao: 2,
    exportadoEm: new Date().toISOString(),
    perfilBebe,
    localUsuario,
    fase: selectFase.value,
    remedios,
    compromissos,
    consultasSaude,
    vacinasBebe,
    registros
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `babyflow-backup-${dataLocal(new Date())}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("inputImportar").addEventListener("change", (e) => {
  const arquivo = e.target.files[0];
  if (!arquivo) return;
  const leitor = new FileReader();
  leitor.onload = (ev) => {
    try {
      const dados = JSON.parse(ev.target.result);
      if (Array.isArray(dados.registros)) {
        registros = dados.registros;
        if (Array.isArray(dados.remedios)) remedios = dados.remedios;
        if (Array.isArray(dados.compromissos)) compromissos = dados.compromissos;
        if (Array.isArray(dados.consultasSaude)) consultasSaude = dados.consultasSaude;
        if (Array.isArray(dados.vacinasBebe)) vacinasBebe = dados.vacinasBebe;
        if (dados.perfilBebe) {
          perfilBebe = dados.perfilBebe;
          inputNomeBebe.value = perfilBebe.nome || "";
          inputNascimentoBebe.value = perfilBebe.nascimento || "";
        }
        if (dados.localUsuario) {
          localUsuario = dados.localUsuario;
          inputEstado.value = localUsuario.estado || "SP";
          inputCidade.value = localUsuario.cidade || "";
          atualizarStatusLocalFeriados();
        }
        if (dados.fase && parametrosFase[dados.fase]) {
          selectFase.value = dados.fase;
          localStorage.setItem("babyflow-fase", dados.fase);
        }
        salvar();
        sincronizarClimaLocal(true);
        atualizarTela();
        alert("Backup restaurado com sucesso!");
      } else {
        alert("Arquivo de backup inválido.");
      }
    } catch {
      alert("Não foi possível ler o arquivo selecionado.");
    }
  };
  leitor.readAsText(arquivo);
  e.target.value = "";
});

// ==========================================
// COPIAR RESUMO PARA WHATSAPP / PEDIATRA
// ==========================================
function gerarTextoResumoDia() {
  const registrosData = registros
    .filter(r => r.data === dataSelecionada)
    .sort((a, b) => (a.timestamp || a.id) - (b.timestamp || b.id));

  const metricas = calcularMetricasDia(dataSelecionada);
  const textoData = document.getElementById("dataHoje").textContent;
  const nome = perfilBebe.nome ? ` (${perfilBebe.nome})` : "";

  const linhas = registrosData.map(r => `- ${r.horario} | ${r.evento}${r.obs ? ` (${r.obs})` : ""}`);
  return [
    `*Resumo BabyFlow${nome} — ${textoData}*`,
    `Mamadas: ${metricas.mamadas} | Fraldas: ${metricas.fraldas}`,
    `Sono total: ${formatarDuracao(metricas.totalMinutosSono)} (Diurno: ${formatarDuracao(metricas.sonoDiurnoMin)} | Noturno: ${formatarDuracao(metricas.sonoNoturnoMin)})`,
    "",
    linhas.length ? linhas.join("\n") : "Nenhum registro neste dia."
  ].join("\n");
}

document.getElementById("btnCopiarResumo").addEventListener("click", () => {
  const textoFinal = gerarTextoResumoDia();
  navigator.clipboard.writeText(textoFinal).then(() => {
    const btn = document.getElementById("btnCopiarResumo");
    btn.innerHTML = `${renderIcon("check")} Resumo copiado!`;
    setTimeout(() => {
      btn.innerHTML = `${renderIcon("copiar")} Copiar resumo`;
    }, 2000);
  });
});

const btnWhatsapp = document.getElementById("btnEnviarWhatsapp");
if (btnWhatsapp) {
  btnWhatsapp.addEventListener("click", () => {
    const textoFinal = gerarTextoResumoDia();
    const url = `https://wa.me/?text=${encodeURIComponent(textoFinal)}`;
    window.open(url, "_blank");
  });
}

// ==========================================
// INICIALIZAÇÃO DE EVENTOS
// ==========================================
document.querySelectorAll(".acao[data-evento]").forEach(btn => {
  btn.addEventListener("click", () => {
    fecharOpcoesNinho();
    registrar(btn.dataset.evento);
  });
});

document.getElementById("limparHistorico").addEventListener("click", () => {
  const hojeStr = dataLocal(new Date());
  if (confirm("Tem certeza que deseja apagar todos os registros de hoje?")) {
    registros = registros.filter(r => r.data !== hojeStr);
    salvar();
    atualizarTela();
  }
});

atualizarStatusLocalFeriados();
sincronizarFeriadosApi(new Date().getFullYear(), localUsuario.estado, localUsuario.cidade);
sincronizarClimaLocal();
atualizarCronometroVisual();
atualizarTela();
setInterval(atualizarCronometroVisual, 1000);
setInterval(atualizarTela, 60000);