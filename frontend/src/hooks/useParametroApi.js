import { useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { aplicarParametroApi, apiEscolhida } from "../services/api.js";
import { anexarApi } from "./useNavegacaoComApi.js";

/**
 * Lê o parâmetro `?api=` da URL pelo React Router (sem acessar window/document)
 * e define qual backend o frontend vai usar.
 *
 * 1. Roda durante a renderização do App — antes dos useEffect das páginas, que são
 *    os que disparam as requisições —, garantindo que a primeira chamada já use o
 *    backend escolhido. A operação é idempotente (só grava no sessionStorage).
 * 2. Se a URL atual não tem `?api=` mas a aba já tem um backend escolhido (ex.: a
 *    pessoa recarregou /login sem o parâmetro), recoloca o `?api=` na barra de
 *    endereço com `replace`, sem criar uma nova entrada no histórico.
 */
export default function useParametroApi() {
  const [parametros] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const parametro = parametros.get("api");
  aplicarParametroApi(parametro);

  const api = apiEscolhida();
  useEffect(() => {
    if (parametro === null && api) {
      navigate(
        anexarApi({ pathname: location.pathname, search: location.search, hash: location.hash }, api),
        { replace: true, state: location.state }
      );
    }
  }, [parametro, api, location, navigate]);
}
