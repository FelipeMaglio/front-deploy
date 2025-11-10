import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./components/context/AuthContext";
import AuthPage from "./components/Auth/AuthPage";

import Home from "./routes/Home/Home";
import Consultas from "./routes/Consultas/Consultas";
import Faq from "./routes/Faq/Faq";
import Triagem from "./routes/Triagem/Triagem";
import Feedbacks from "./routes/Feedbacks/Feedbacks";
import Integrantes from "./routes/Integrantes/Integrantes";
import Error from "./routes/Error/Error";
import Sobre from "./routes/Sobre/Sobre"


function App() {
  return (
    <BrowserRouter>
  <AuthProvider>
    <Routes>
      {/* Rotas protegidas */}
      <Route path="/clientes" element={<Home />} />
      <Route path="/clientes/consultas" element={<Consultas />} />
      <Route path="/clientes/faq" element={<Faq />} />
      <Route path="/clientes/triagem/:id" element={<Triagem />} />
      <Route path="/clientes/feedbacks" element={<Feedbacks/>}/>
      <Route path="/clientes/integrantes" element={<Integrantes/>}/>
      <Route path="/error" element={<Error/>}/>
      <Route path="/clientes/sobre" element={<Sobre/>}></Route>

      {/* Rotas públicas */}
      <Route path="/*" element={<AuthPage />} />
    </Routes>
  </AuthProvider>
</BrowserRouter>
  );
}

export default App;