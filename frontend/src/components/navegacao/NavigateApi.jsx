import { Navigate } from "react-router-dom";
import { useComApi } from "../../hooks/useNavegacaoComApi.js";

/** <Navigate> (redirecionamento) do React Router que preserva o ?api= no destino. */
export default function NavigateApi({ to, ...resto }) {
  const comApi = useComApi();
  return <Navigate to={comApi(to)} {...resto} />;
}
