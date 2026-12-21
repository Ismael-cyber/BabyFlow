// ==========================================
// CONFIGURAÇÃO SUPABASE (LENDO DE WINDOW.ENV)
// ==========================================
const SUPABASE_URL = window.ENV?.SUPABASE_URL || "";
const SUPABASE_ANON_KEY = window.ENV?.SUPABASE_ANON_KEY || "";
const CHAVE_SESSAO_OFFLINE = "babyflow-sessao-offline-v1";

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error("Credenciais do Supabase não encontradas. Verifique o arquivo config.js.");
}

let sb = null;
if (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY) {
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

let familiaIdAtual = null;
let usuarioAtual = null;
let modoAuth = "login"; // "login" | "cadastro"
let sincronizandoRemoto = false;
let canalRealtime = null;
let logoutManual = false;

function lerSessaoOffline() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_SESSAO_OFFLINE));
    return salvo && salvo.familiaId ? salvo : null;
  } catch {
    return null;
  }
}

function salvarSessaoOffline(dados) {
  localStorage.setItem(CHAVE_SESSAO_OFFLINE, JSON.stringify({
    userId: dados.userId,
    email: dados.email || "",
    familiaId: dados.familiaId,
    codigoConvite: dados.codigoConvite || ""
  }));
}

function limparSessaoOffline() {
  localStorage.removeItem(CHAVE_SESSAO_OFFLINE);
}

function entrarEmModoOffline(sessaoSalva) {
  if (!sessaoSalva || !sessaoSalva.familiaId) return false;
  usuarioAtual = { id: sessaoSalva.userId || null, email: sessaoSalva.email || "" };
  familiaIdAtual = sessaoSalva.familiaId;
  injetarCardContaConfig(sessaoSalva.email || "Conta conectada", sessaoSalva.codigoConvite, true);
  document.body.classList.remove("nao-autenticado");
  telaAuth.classList.add("oculto");
  if (typeof atualizarCronometroVisual === "function") atualizarCronometroVisual();
  if (typeof atualizarTela === "function") atualizarTela();
  return true;
}

// Se abrir sem internet em um aparelho já logado, libera direto sem piscar tela de login
const sessaoOfflineInicial = lerSessaoOffline();
if (!navigator.onLine && sessaoOfflineInicial) {
  document.body.classList.remove("nao-autenticado");
} else {
  document.body.classList.add("nao-autenticado");
}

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

  if (!navigator.onLine) {
    authErroMsg.textContent = "Sem internet no momento. Conecte-se para entrar na conta pela primeira vez neste aparelho.";
    authErroMsg.style.display = "block";
    return;
  }

  if (!sb) {
    authErroMsg.textContent = "Recarregue a página com internet para carregar o login.";
    authErroMsg.style.display = "block";
    return;
  }

  btnSubmitAuth.disabled = true;
  logoutManual = false;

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
function injetarCardContaConfig(email, codigoConvite, modoOffline = false) {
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
      Conectado como <strong>${email}</strong>${modoOffline ? " <em>(modo offline)</em>" : ""}<br>
      <small style="color:var(--cinza);">Código da família: <strong>${codigoConvite || "Ativo"}</strong> (compartilhe este código no cadastro do 2º celular)</small>
    </p>
    <button type="button" id="btnLogoutBabyFlow" class="btn-hoje" style="border-color:#C0392B; color:#C0392B; margin-top:6px;">
      Sair da conta
    </button>
  `;

  document.getElementById("btnLogoutBabyFlow").addEventListener("click", async () => {
    logoutManual = true;
    limparSessaoOffline();
    if (canalRealtime && sb) sb.removeChannel(canalRealtime);
    usuarioAtual = null;
    familiaIdAtual = null;
    if (sb && navigator.onLine) {
      try {
        await sb.auth.signOut();
      } catch {
        // Encerra localmente mesmo se houver falha de rede
      }
    }
    document.body.classList.add("nao-autenticado");
    telaAuth.classList.remove("oculto");
  });
}

// ==========================================
// CARREGAMENTO E PERSISTÊNCIA NO POSTGRES
// ==========================================
function existeFilaOfflinePendente() {
  try {
    const filaP = JSON.parse(localStorage.getItem("babyflow-offline-queue-v1") || "null");
    if (!filaP) return false;
    return Object.keys(filaP.upserts || {}).length > 0 || (filaP.deletes || []).length > 0;
  } catch {
    return false;
  }
}

async function carregarDadosDoBanco() {
  if (window.sincronizandoOffline) return;
  if (!navigator.onLine || !sb || !familiaIdAtual) return;
  // Não sobrescreve alterações locais pendentes feitas offline antes de elas subirem
  if (existeFilaOfflinePendente()) return;

  sincronizandoRemoto = true;

  try {
    const [resConfig, resRegs, resAgenda, resCons, resVacs] = await Promise.all([
      sb.from("configuracoes_familia").select("*").eq("familia_id", familiaIdAtual).single(),
      sb.from("registros_rotina").select("*").eq("familia_id", familiaIdAtual),
      sb.from("agenda_compromissos").select("*").eq("familia_id", familiaIdAtual),
      sb.from("saude_consultas").select("*").eq("familia_id", familiaIdAtual),
      sb.from("saude_vacinas").select("*").eq("familia_id", familiaIdAtual)
    ]);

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
  if (!sb || !familiaIdAtual || sincronizandoRemoto) return;

  persistenciaEmAndamento++;
  ignorarRealtimeAte = Date.now() + 4000;

  filaPersistencia = filaPersistencia
    .then(async () => {
      if (!sb || !familiaIdAtual || !navigator.onLine) return;
      ignorarRealtimeAte = Date.now() + 4000;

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

// ==========================================
// REALTIME, SESSÃO E RECUPERAÇÃO OFFLINE
// ==========================================
function iniciarRealtimeFamilia() {
  if (!sb || !navigator.onLine || !familiaIdAtual) return;
  if (canalRealtime) sb.removeChannel(canalRealtime);

  canalRealtime = sb
    .channel(`familia-${familiaIdAtual}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", filter: `familia_id=eq.${familiaIdAtual}` },
      () => {
        if (persistenciaEmAndamento > 0 || Date.now() < ignorarRealtimeAte) return;
        if (typeof editandoRegistroId !== "undefined" && editandoRegistroId !== null) return;
        carregarDadosDoBanco();
      }
    )
    .subscribe();
}

window.addEventListener("online", () => {
  if (!sb) {
    window.location.reload();
    return;
  }
  if (familiaIdAtual) {
    iniciarRealtimeFamilia();
  }
});

if (!sb) {
  if (sessaoOfflineInicial) {
    entrarEmModoOffline(sessaoOfflineInicial);
  } else {
    document.body.classList.add("nao-autenticado");
    telaAuth.classList.remove("oculto");
  }
} else {
  if (!navigator.onLine && sessaoOfflineInicial) {
    entrarEmModoOffline(sessaoOfflineInicial);
  }

  sb.auth.onAuthStateChange(async (event, session) => {
    const sessaoSalva = lerSessaoOffline();

    if (!session || !session.user) {
      // Sem internet: não expulsa quem já estava logado neste aparelho
      if (!logoutManual && !navigator.onLine && sessaoSalva) {
        entrarEmModoOffline(sessaoSalva);
        return;
      }
      if (event === "SIGNED_OUT" && logoutManual) {
        limparSessaoOffline();
      }
      usuarioAtual = null;
      familiaIdAtual = null;
      document.body.classList.add("nao-autenticado");
      telaAuth.classList.remove("oculto");
      return;
    }

    usuarioAtual = session.user;

    // Se estiver offline, libera direto usando a família salva neste celular
    if (!navigator.onLine) {
      if (sessaoSalva && sessaoSalva.familiaId) {
        entrarEmModoOffline({
          ...sessaoSalva,
          userId: usuarioAtual.id,
          email: usuarioAtual.email || sessaoSalva.email
        });
      } else {
        authErroMsg.textContent = "Conecte-se à internet uma vez para concluir o acesso e liberar o modo offline.";
        authErroMsg.style.display = "block";
      }
      return;
    }

    const codigoPendente = localStorage.getItem("babyflow-pending-familia") || `familia-${usuarioAtual.id.slice(0, 8)}`;

    try {
      const { data: famId, error } = await sb.rpc("vincular_ou_criar_familia", {
        p_codigo_convite: codigoPendente,
        p_nome_bebe: perfilBebe.nome || ""
      });

      if (error) {
        if (sessaoSalva && /fetch|network|failed/i.test(error.message || "")) {
          entrarEmModoOffline(sessaoSalva);
          return;
        }
        authErroMsg.textContent = "Erro ao vincular família: " + error.message;
        authErroMsg.style.display = "block";
        return;
      }

      localStorage.removeItem("babyflow-pending-familia");
      familiaIdAtual = famId;

      let codigoConvite = sessaoSalva?.codigoConvite || "";
      try {
        const { data: famInfo } = await sb
          .from("familias")
          .select("codigo_convite")
          .eq("id", familiaIdAtual)
          .single();
        if (famInfo?.codigo_convite) codigoConvite = famInfo.codigo_convite;
      } catch {
        // Mantém código salvo localmente caso a consulta oscile
      }

      salvarSessaoOffline({
        userId: usuarioAtual.id,
        email: usuarioAtual.email || "",
        familiaId: familiaIdAtual,
        codigoConvite
      });

      injetarCardContaConfig(usuarioAtual.email, codigoConvite, false);
      document.body.classList.remove("nao-autenticado");
      telaAuth.classList.add("oculto");

      await carregarDadosDoBanco();
      iniciarRealtimeFamilia();
    } catch (err) {
      if (sessaoSalva) {
        entrarEmModoOffline(sessaoSalva);
      } else {
        authErroMsg.textContent = "Sem conexão para validar o acesso agora.";
        authErroMsg.style.display = "block";
      }
    }
  });
}