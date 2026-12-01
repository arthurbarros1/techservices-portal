import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import TrocaSenha from "./pages/TrocaSenha.jsx";
import CadastroCliente from "./pages/CadastroCliente.jsx";
import Servicos from "./pages/Servicos.jsx";
import CadastroServico from "./pages/CadastroServico.jsx";
import RotaProtegida from "./components/layout/RotaProtegida.jsx";
import NavigateApi from "./components/navegacao/NavigateApi.jsx";
import useParametroApi from "./hooks/useParametroApi.js";

export default function App() {
  // ?api=http://localhost:3000 (Node) ou ?api=http://localhost:8080 (Java)
  useParametroApi();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/troca-senha" element={<TrocaSenha />} />
      <Route path="/cadastro" element={<CadastroCliente />} />
      <Route
        path="/servicos"
        element={<RotaProtegida><Servicos /></RotaProtegida>}
      />
      <Route
        path="/servicos/novo"
        element={<RotaProtegida><CadastroServico /></RotaProtegida>}
      />
      <Route path="*" element={<NavigateApi to="/" replace />} />
    </Routes>
  );
}
