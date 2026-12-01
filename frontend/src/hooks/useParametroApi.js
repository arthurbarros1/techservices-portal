import { useSearchParams } from "react-router-dom";
import { aplicarParametroApi } from "../services/api.js";

/**
 * Lê o parâmetro `?api=` da URL pelo React Router (sem acessar window/document)
 * e define qual backend o frontend vai usar.
 *
 * Roda durante a renderização do App — antes dos useEffect das páginas, que são
 * os que disparam as requisições —, garantindo que a primeira chamada já use o
 * backend escolhido. A operação é idempotente (só grava no sessionStorage).
 */
export default function useParametroApi() {
  const [parametros] = useSearchParams();
  aplicarParametroApi(parametros.get("api"));
}
