import React from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { Link } from "react-router-dom";
import { createUsuario } from "../../services/serviceApi.ts";

interface RegisterFormInputs {
  email: string;
  password: string;
  confirmPassword: string;
}

const Registrar: React.FC = () => {
  const { register, handleSubmit, formState: { errors }, watch } = useForm<RegisterFormInputs>();
  const password = watch("password");

  const onSubmit: SubmitHandler<RegisterFormInputs> = async (data) => {
    try {
      await createUsuario({
        login: data.email,
        senha: data.password,
      });

      const users = JSON.parse(localStorage.getItem("users") || "[]");
      users.push({ email: data.email, password: data.password });
      localStorage.setItem("users", JSON.stringify(users));

      alert("Usuário registrado com sucesso!");
    } catch (err: any) {
      console.error("Erro ao registrar usuário:", err);
      alert("Erro ao registrar usuário. Verifique o servidor e tente novamente.\n" + err.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form 
        onSubmit={handleSubmit(onSubmit)} 
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md"
      >
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Crie sua conta
        </h1>

        <input
          type="email"
          placeholder="E-mail"
          {...register("email", { required: "E-mail obrigatório" })}
          className="w-full px-4 py-2 mb-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}

        <input
          type="password"
          placeholder="Senha"
          {...register("password", { required: "Senha obrigatória" })}
          className="w-full px-4 py-2 mb-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}

        <input
          type="password"
          placeholder="Confirme a senha"
          {...register("confirmPassword", { validate: v => v === password || "Senhas não coincidem" })}
          className="w-full px-4 py-2 mb-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {errors.confirmPassword && <span className="text-red-500 text-sm">{errors.confirmPassword.message}</span>}

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Registrar
        </button>

        <p className="text-center text-sm mt-4">
          Já tem conta?{" "}
          <Link to="/" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Registrar;
