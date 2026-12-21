// ==========================================
// CONFIGURAÇÃO SUPABASE (LENDO DE WINDOW.ENV)
// ==========================================
const SUPABASE_URL = window.ENV?.SUPABASE_URL || "";
const SUPABASE_ANON_KEY = window.ENV?.SUPABASE_ANON_KEY || "";

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error("Credenciais do Supabase não encontradas. Verifique o arquivo config.js.");
}

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

let familiaIdAtual = null;
let usuarioAtual = null;
let modoAuth = "login"; // "login" | "cadastro"
let sincronizandoRemoto = false;
let canalRealtime = null;

// Bloqueia a interface imediatamente até validar sessão
document.body.classList.add("nao-autenticado");

// ==========================================
// CONTROLE DA TELA DE LOGIN / CADASTRO
// ==========================================
const telaAuth = document.getElementById("telaAuth");
const tabLogin = document.getElementById("tabLogin");
const tabCadastro = document.getElementById("tabCadastro");
const campoCodigoAuth = document.getElementById("campoCodigoFamiliaAuth");
const btnSubmitAuth = document.getElementById("btnSubmitAuth");
const authErroMsg = document.getElementById("authErroMsg");

function alternarModoAuth(novoModo) {
  modoAuth = novoModo;
  authErroMsg.style.display = "none";
  tabLogin.classList.toggle("ativo", modoAuth === "login");
  tabCadastro.classList.toggle("ativo", modoAuth === "cadastro");
  campoCodigoAuth.style.display = modoAuth === "cadastro" ? "flex" : "none";
  btnSubmitAuth.textContent = modoAuth === "login" ? "Entrar no BabyFlow" : "Criar conta e vincular";
}

tabLogin.addEventListener("click", () => alternarModoAuth("login"));
tabCadastro.addEventListener("click", () => alternarModoAuth("cadastro"));

document.getElementById("formAuth").addEventListener("submit", async (e) => {
  e.preventDefault();
  authErroMsg.style.display = "none";
  btnSubmitAuth.disabled = true;

  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authSenha").value;
  const codigoConvite = document.getElementById("authCodigoFamilia").value.trim();

  try {
    if (modoAuth === "cadastro") {
      if (!codigoConvite) {
        throw new Error("Informe um código de família para vincular os dois celulares.");
      }
      localStorage.setItem("babyflow-pending-familia", codigoConvite);
      const { error } = await sb.auth.signUp({ email, password });
      if (error) throw error;
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
    }
  } catch (err) {
    authErroMsg.textContent = err.message || "Não foi possível autenticar.";
    authErroMsg.style.display = "block";
  } finally {
    btnSubmitAuth.disabled = false;
  }
});

// ==========================================
// CARD DE CONTA E LOGOUT EM CONFIGURAÇÕES
// ==========================================
function injetarCardContaConfig(email, codigoConvite) {
  const pagConfig = document.getElementById("pagina-config");
  if (!pagConfig) return;

  let cardConta = document.getElementById("cardContaSeguranca");
  if (!cardConta) {
    cardConta = document.createElement("div");
    cardConta.id = "cardContaSeguranca";
    cardConta.className = "card-config";
    pagConfig.prepend(cardConta);
  }

  cardConta.innerHTML = `
    <span class="etiqueta">CONTA E SINCRONIZAÇÃO NA NUVEM</span>
    <p style="font-size:13px; margin:6px 0;">
      Conectado como <strong>${email}</strong><br>
      <small style="color:var(--cinza);">Código da família: <strong>${codigoConvite || "Ativo"}</strong> (compartilhe este código no cadastro do 2º celular)</small>
    </p>
    <button type="button" id="btnLogoutBabyFlow" class="btn-hoje" style="border-color:#C0392B; color:#C0392B; margin-top:6px;">
      Sair da conta
    </button>
  `;

  document.getElementById("btnLogoutBabyFlow").addEventListener("click", async () => {
    if (canalRealtime) sb.removeChannel(canalRealtime);
    await sb.auth.signOut();
  });
}

// ==========================================
// CARREGAMENTO E PERSISTÊNCIA NO POSTGRES
// ==========================================
async function carregarDadosDoBanco() {
  if (window.sincronizandoOffline) return;
  if (!familiaIdAtual) return;
  sincronizandoRemoto = true;

  try {
    const [resConfig, resRegs, resAgenda, resCons, resVacs] = await Promise.all([
      sb.from("configuracoes_familia").select("*").eq("familia_id", familiaIdAtual).single(),
      sb.from("registros_rotina").select("*").eq("familia_id", familiaIdAtual),
      sb.from("agenda_compromissos").select("*").eq("familia_id", familiaIdAtual),
      sb.from("saude_consultas").select("*").eq("familia_id", familiaIdAtual),
      sb.from("saude_vacinas").select("*").eq("familia_id", familiaIdAtual)
    ]);

    // Se o banco ainda estiver vazio e houver dados locais antigos, migra automaticamente
    const bancoVazio =
      (!resRegs.data || resRegs.data.length === 0) &&
      (!resCons.data || resCons.data.length === 0) &&
      registros.length > 0;

    if (bancoVazio) {
      sincronizandoRemoto = false;
      await persistirTudoNoSupabase();
      return;
    }

    if (resConfig.data) {
      const cfg = resConfig.data;
      perfilBebe = {
        nome: cfg.nome_bebe || "",
        nascimento: cfg.data_nascimento || ""
      };
      localUsuario = {
        estado: cfg.estado || "SP",
        cidade: cfg.cidade || "São Bernardo do Campo"
      };
      if (Array.isArray(cfg.remedios)) remedios = cfg.remedios;
      const cfgUpdatedMs = cfg.updated_at ? new Date(cfg.updated_at).getTime() : 0;
      if (window.ultimoLimpoCronoMs && cfg.crono_atual && cfgUpdatedMs <= window.ultimoLimpoCronoMs) {
        cronoAtual = null;
      } else {
        cronoAtual = cfg.crono_atual || null;
      }

      if (cfg.fase_bebe && parametrosFase[cfg.fase_bebe]) {
        selectFase.value = cfg.fase_bebe;
        localStorage.setItem("babyflow-fase", cfg.fase_bebe);
      }
      inputNomeBebe.value = perfilBebe.nome;
      inputNascimentoBebe.value = perfilBebe.nascimento;
      inputEstado.value = localUsuario.estado;
      inputCidade.value = localUsuario.cidade;
    }

    if (resRegs.data) {
      registros = resRegs.data.map(r => ({
        id: Number(r.id),
        timestamp: Number(r.timestamp_ms),
        evento: r.evento,
        horario: r.horario,
        data: r.data,
        obs: r.obs || "",
        duracaoMinutos: r.duracao_minutos || 0,
        mama: r.mama || "",
        ml: r.ml || "",
        localSono: r.local_sono || "",
        tipoSono: r.tipo_sono || "",
        remedioNome: r.remedio_nome || ""
      }));
    }

    if (resAgenda.data) {
      compromissos = resAgenda.data.map(c => ({
        id: c.id,
        quem: c.quem,
        data: c.data,
        hora: c.hora || "",
        repeticao: c.repeticao || "unico",
        titulo: c.titulo,
        obs: c.obs || ""
      }));
    }

    if (resCons.data) {
      consultasSaude = resCons.data.map(c => ({
        id: Number(c.id),
        data: c.data,
        peso: c.peso !== null ? Number(c.peso) : null,
        altura: c.altura !== null ? Number(c.altura) : null,
        pc: c.pc !== null ? Number(c.pc) : null,
        obs: c.obs || ""
      }));
    }

    if (resVacs.data && resVacs.data.length > 0) {
      vacinasBebe = vacinasBebe.map(base => {
        const encontrada = resVacs.data.find(v => v.id === base.id);
        return encontrada
          ? {
              ...base,
              aplicada: Boolean(encontrada.aplicada),
              dataAgendada: encontrada.data_agendada || "",
              dataAplicada: encontrada.data_aplicada || "",
              obs: encontrada.obs || ""
            }
          : base;
      });
    }

    salvarLocalOriginal();
    atualizarStatusLocalFeriados();
    atualizarCronometroVisual();
    atualizarTela();
  } finally {
    sincronizandoRemoto = false;
  }
}

let filaPersistencia = Promise.resolve();
let persistenciaEmAndamento = 0;
let ignorarRealtimeAte = 0;

async function persistirTudoNoSupabase() {
  if (!navigator.onLine || window.sincronizandoOffline) return;
  if (!familiaIdAtual || sincronizandoRemoto) return;

  persistenciaEmAndamento++;
  ignorarRealtimeAte = Date.now() + 4000;

  filaPersistencia = filaPersistencia
    .then(async () => {
      if (!familiaIdAtual) return;
      ignorarRealtimeAte = Date.now() + 4000;

      // 1. Configurações e cronômetro ativo
      await sb.from("configuracoes_familia").upsert({
        familia_id: familiaIdAtual,
        nome_bebe: perfilBebe.nome || "",
        data_nascimento: perfilBebe.nascimento || null,
        fase_bebe: selectFase.value,
        estado: localUsuario.estado || "SP",
        cidade: localUsuario.cidade || "",
        remedios: remedios,
        crono_atual: cronoAtual,
        updated_at: new Date().toISOString()
      });

      // 2. Registros de rotina (upsert + limpeza de excluídos)
      if (registros.length > 0) {
        const payloadRegs = registros.map(r => ({
          id: r.id,
          familia_id: familiaIdAtual,
          criado_por: usuarioAtual?.id || null,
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
        await sb.from("registros_rotina").upsert(payloadRegs);
        const idsAtivos = registros.map(r => r.id);
        await sb.from("registros_rotina")
          .delete()
          .eq("familia_id", familiaIdAtual)
          .not("id", "in", `(${idsAtivos.join(",")})`);
      } else {
        await sb.from("registros_rotina").delete().eq("familia_id", familiaIdAtual);
      }

      // 3. Agenda
      if (compromissos.length > 0) {
        const payloadAg = compromissos.map(c => ({
          id: String(c.id),
          familia_id: familiaIdAtual,
          quem: c.quem || "bebe",
          data: c.data,
          hora: c.hora || "",
          repeticao: c.repeticao || "unico",
          titulo: c.titulo,
          obs: c.obs || ""
        }));
        await sb.from("agenda_compromissos").upsert(payloadAg);
        const idsAg = compromissos.map(c => `"${String(c.id)}"`).join(",");
        await sb.from("agenda_compromissos")
          .delete()
          .eq("familia_id", familiaIdAtual)
          .not("id", "in", `(${idsAg})`);
      } else {
        await sb.from("agenda_compromissos").delete().eq("familia_id", familiaIdAtual);
      }

      // 4. Consultas de crescimento
      if (consultasSaude.length > 0) {
        const payloadCons = consultasSaude.map(c => ({
          id: c.id,
          familia_id: familiaIdAtual,
          data: c.data,
          peso: c.peso,
          altura: c.altura,
          pc: c.pc,
          obs: c.obs || ""
        }));
        await sb.from("saude_consultas").upsert(payloadCons);
        const idsCons = consultasSaude.map(c => c.id).join(",");
        await sb.from("saude_consultas")
          .delete()
          .eq("familia_id", familiaIdAtual)
          .not("id", "in", `(${idsCons})`);
      } else {
        await sb.from("saude_consultas").delete().eq("familia_id", familiaIdAtual);
      }

      // 5. Vacinas
      const payloadVacs = vacinasBebe.map(v => ({
        familia_id: familiaIdAtual,
        id: v.id,
        idade: v.idade,
        titulo: v.titulo,
        doses: v.doses,
        aplicada: Boolean(v.aplicada),
        data_agendada: v.dataAgendada || null,
        data_aplicada: v.dataAplicada || null,
        obs: v.obs || ""
      }));
      await sb.from("saude_vacinas").upsert(payloadVacs);
    })
    .catch(err => console.error("Erro ao salvar no Supabase:", err))
    .finally(() => {
      persistenciaEmAndamento = Math.max(0, persistenciaEmAndamento - 1);
      ignorarRealtimeAte = Date.now() + 2500;
    });

  return filaPersistencia;
}

// Sobrescreve salvar() do app.js mantendo cache offline + envio sequencial para o Supabase
const salvarLocalOriginal = window.salvar;
window.salvar = function () {
  salvarLocalOriginal();
  persistirTudoNoSupabase();
};

function iniciarRealtimeFamilia() {
  if (canalRealtime) sb.removeChannel(canalRealtime);

  canalRealtime = sb
    .channel(`familia-${familiaIdAtual}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", filter: `familia_id=eq.${familiaIdAtual}` },
      () => {
        // Ignora eco dos próprios salvamentos recentes
        if (persistenciaEmAndamento > 0 || Date.now() < ignorarRealtimeAte) return;
        // Não recarrega a lista enquanto você escolhe horário no reloginho
        if (typeof editandoRegistroId !== "undefined" && editandoRegistroId !== null) return;
        carregarDadosDoBanco();
      }
    )
    .subscribe();
}

sb.auth.onAuthStateChange(async (_event, session) => {
  if (!session || !session.user) {
    usuarioAtual = null;
    familiaIdAtual = null;
    document.body.classList.add("nao-autenticado");
    telaAuth.classList.remove("oculto");
    return;
  }

  usuarioAtual = session.user;
  const codigoPendente = localStorage.getItem("babyflow-pending-familia") || `familia-${usuarioAtual.id.slice(0, 8)}`;

  const { data: famId, error } = await sb.rpc("vincular_ou_criar_familia", {
    p_codigo_convite: codigoPendente,
    p_nome_bebe: perfilBebe.nome || ""
  });

  if (error) {
    authErroMsg.textContent = "Erro ao vincular família: " + error.message;
    authErroMsg.style.display = "block";
    return;
  }

  localStorage.removeItem("babyflow-pending-familia");
  familiaIdAtual = famId;

  const { data: famInfo } = await sb
    .from("familias")
    .select("codigo_convite")
    .eq("id", familiaIdAtual)
    .single();

  injetarCardContaConfig(usuarioAtual.email, famInfo?.codigo_convite);

  document.body.classList.remove("nao-autenticado");
  telaAuth.classList.add("oculto");

  await carregarDadosDoBanco();
  iniciarRealtimeFamilia();
});