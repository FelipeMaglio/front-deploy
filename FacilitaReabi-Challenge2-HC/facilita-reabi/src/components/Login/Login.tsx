import React from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

interface LoginFormInputs {
  email: string;
  password: string;
}

const Login: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>();
  const { login } = useAuth();
  const navigate = useNavigate();


  const onSubmit: SubmitHandler<LoginFormInputs> = async () => {
  try {
    // DEV: aceita qualquer login (não chame o backend)
    console.warn("DEV MODE: any login allowed — only for local testing");
    login();           // seu context/auth
    navigate("/clientes");
  } catch (err: any) {
    console.error(err);
    alert(err.message || "Erro ao fazer login.");
  }
};

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form 
        onSubmit={handleSubmit(onSubmit)} 
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md"
      >
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Acesse o sistema
        </h1>

        <div className="mb-4 relative">
          <input
            type="email"
            placeholder="E-mail"
            {...register("email", { required: "E-mail obrigatório" })}
            className="w-full px-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <FaUser className="absolute left-3 top-3 text-gray-400" />
          {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
        </div>

        <div className="mb-4 relative">
          <input
            type="password"
            placeholder="Senha"
            {...register("password", { required: "Senha obrigatória" })}
            className="w-full px-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <FaLock className="absolute left-3 top-3 text-gray-400" />
          {errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>

        <p className="text-center text-sm mt-4">
          Não tem conta?{" "}
          <Link to="/registrar" className="text-blue-600 hover:underline">
            Registrar
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
