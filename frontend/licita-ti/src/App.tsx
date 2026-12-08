import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AllLayout } from "./layouts/AppLayout";

import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Licitacoes } from "./pages/Licitacoes";
import { Agent } from "./pages/Agent";
import { Pesquisa } from "./pages/Pesquisa";
import { Monitoramento } from "./pages/Monitoramento";
import { Alertas } from "./pages/Alertas";
import { Fornecedores } from "./pages/Fornecedores";
import { Favoritos } from "./pages/Favoritos";
import { Analises } from "./pages/Analises";
import { Relatorios } from "./pages/Relatorios";
import { Integracoes } from "./pages/Integracoes";
import { Settings } from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* rotas publicas */}
        <Route path="/login" element={<Login /> } />
        <Route element={<AllLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="licitacoes" element={<Licitacoes />} />
          <Route path="agent" element={<Agent />} />
          <Route path="pesquisa" element={<Pesquisa />} />
          <Route path="monitoramento" element={<Monitoramento />} />
          <Route path="alertas" element={<Alertas />} />
          <Route path="fornecedores" element={<Fornecedores />} />
          <Route path="favoritos" element={<Favoritos />} />
          <Route path="analises" element={<Analises />} />
          <Route path="relatorios" element={<Relatorios />} />
          <Route path="integracoes" element={<Integracoes />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
