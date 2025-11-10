import { Routes, Route } from "react-router-dom";
import Login from "../Login/Login";
import Registrar from "../Registrar/Registrar";

const AuthPage: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/registrar" element={<Registrar />} />
    </Routes>
  );
};

export default AuthPage;
