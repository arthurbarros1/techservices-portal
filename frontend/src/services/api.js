// Cliente HTTP da API (fetch nativo). Funciona com os dois backends:
// Spring Boot (porta 8080) e Node.js/Express (porta 3000).

const CHAVE_API = "ts_api_url";
const API_PADRAO = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");

/** Aceita apenas URLs http(s) e remove a barra final; devolve null se inválida. */
function normalizarUrl(valor) {
  try {
    const url = new URL(valor.trim());
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.toString().replace(/\/+$/, "");
  } catch {
    return null;
  }
}

function lerSessao() {
  try { return sessionStorage.getItem(CHAVE_API); } catch { return null; }
}

function gravarSessao(valor) {
  try {
    if (valor) sessionStorage.setItem(CHAVE_API, valor);
    else sessionStorage.removeItem(CHAVE_API);
  } catch { /* armazenamento indisponível: vale só para esta requisição */ }
}

/**
 * Aplica o valor do parâmetro `?api=` da barra de endereço (lido pelo React Router,
 * via hook useParametroApi). A escolha fica salva no sessionStorage e continua valendo
 * ao navegar entre as páginas; `?api=padrao` limpa a escolha. Idempotente.
 */
export function aplicarParametroApi(parametro) {
  if (parametro === null || parametro === undefined) return;

  const antes = lerSessao();
  if (["", "padrao", "default", "reset"].includes(parametro.trim().toLowerCase())) {
    gravarSessao(null);
  } else {
    const url = normalizarUrl(parametro);
    if (!url) {
      console.warn(`[api] Parâmetro ?api= ignorado (URL inválida): ${parametro}`);
      return;
    }
    gravarSessao(url);
  }
  if (lerSessao() !== antes) console.info(`[api] Backend em uso: ${urlBaseApi()}`);
}

/**
 * URL base da API, em ordem de prioridade:
 *  1. escolha feita via `?api=` (salva no sessionStorage);
 *  2. VITE_API_URL ou http://localhost:8080.
 * É avaliada a cada requisição, então a troca não exige reiniciar o Vite.
 */
export function urlBaseApi() {
  return lerSessao() || API_PADRAO;
}

/** Backend escolhido explicitamente via ?api= nesta aba, ou null se estiver no padrão. */
export function apiEscolhida() {
  return lerSessao();
}

console.info(`[api] Backend em uso: ${urlBaseApi()}`);

/** Erro de API com status HTTP e eventuais mensagens por campo. */
export class ApiError extends Error {
  constructor(status, mensagem, campos) {
    super(mensagem);
    this.status = status;
    this.campos = campos || {};
  }
}

async function requisicao(caminho, { method = "GET", body } = {}) {
  let resposta;
  try {
    resposta = await fetch(urlBaseApi() + caminho, {
      method,
      headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new ApiError(0, `Não foi possível conectar ao servidor (${urlBaseApi()}). Verifique se o backend está em execução.`);
  }

  const texto = await resposta.text();
  const dados = texto ? JSON.parse(texto) : null;

  if (!resposta.ok) {
    throw new ApiError(
      resposta.status,
      (dados && dados.mensagem) || "Erro inesperado ao comunicar com o servidor.",
      dados && dados.campos
    );
  }
  return dados;
}

const enc = encodeURIComponent;

export const api = {
  // Autenticação
  login: (login, senha) =>
    requisicao("/api/auth/login", { method: "POST", body: { login, senha } }),
  trocarSenha: (login, senhaAtual, novaSenha) =>
    requisicao("/api/auth/password", { method: "PUT", body: { login, senhaAtual, novaSenha } }),

  // Clientes
  cadastrarCliente: (cliente) =>
    requisicao("/api/clientes", { method: "POST", body: cliente }),
  buscarCliente: (login) => requisicao(`/api/clientes/${enc(login)}`),

  // Serviços de TI
  listarServicos: () => requisicao("/api/servicos"),
  cadastrarServico: (servico) =>
    requisicao("/api/servicos", { method: "POST", body: servico }),

  // Solicitações
  listarSolicitacoes: (login) => requisicao(`/api/solicitacoes/${enc(login)}`),
  salvarSolicitacoes: (login, lista) =>
    requisicao(`/api/solicitacoes/${enc(login)}`, { method: "PUT", body: lista })
};
