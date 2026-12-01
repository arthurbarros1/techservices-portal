import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiEscolhida } from "../services/api.js";

// Mantém ":" e "/" legíveis na barra de endereço (?api=http://localhost:3000),
// mas codifica caracteres que quebrariam a query string (&, #, espaço, +, %...).
const codificar = (valor) => encodeURIComponent(valor).replace(/%3A/gi, ":").replace(/%2F/gi, "/");

/** Acrescenta (ou substitui) `api=<valor>` no destino, preservando outros parâmetros e o hash. */
export function anexarApi(destino, api) {
  if (!api) return destino;

  if (typeof destino === "string") {
    const [semHash, hash] = destino.split("#");
    const [caminho, query = ""] = semHash.split("?");
    const parametros = query.split("&").filter((p) => p && !p.startsWith("api="));
    parametros.push(`api=${codificar(api)}`);
    return `${caminho}?${parametros.join("&")}${hash !== undefined ? `#${hash}` : ""}`;
  }

  if (destino && typeof destino === "object") {
    const query = (destino.search || "").replace(/^\?/, "");
    const parametros = query.split("&").filter((p) => p && !p.startsWith("api="));
    parametros.push(`api=${codificar(api)}`);
    return { ...destino, search: `?${parametros.join("&")}` };
  }

  return destino;
}

/**
 * Devolve uma função que transforma um destino de rota em outro com o `?api=` atual.
 * O backend vem do sessionStorage (gravado pelo useParametroApi a partir da URL),
 * então reflete inclusive uma troca manual do ?api= na barra de endereço.
 * Com ?api=padrao a escolha é limpa e os links voltam a não ter o parâmetro.
 */
export function useComApi() {
  useLocation(); // re-renderiza o componente a cada mudança de URL
  const api = apiEscolhida();
  return useCallback((destino) => anexarApi(destino, api), [api]);
}

/** Igual ao useNavigate do React Router, mas preservando o ?api=. Números (ex.: -1) passam direto. */
export function useNavegarComApi() {
  const navigate = useNavigate();
  const comApi = useComApi();
  return useCallback(
    (destino, opcoes) => (typeof destino === "number" ? navigate(destino) : navigate(comApi(destino), opcoes)),
    [navigate, comApi]
  );
}
