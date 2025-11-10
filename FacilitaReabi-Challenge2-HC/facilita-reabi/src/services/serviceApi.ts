import type { Usuario, Paciente, Feedback } from "../types/apiTypes";

const BASE = "/api"; 

async function handleResponse(res: Response) {
  if (!res.ok) {
    const message = await res.text();
    throw new Error(`Erro ${res.status}: ${message}`);
  }
  try {

    return res.status === 204 ? null : await res.json();
  } catch {
    return null;
  }
}

export async function createUsuario(usuario: Usuario) {
  const res = await fetch(`${BASE}/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(usuario),
  });
  return handleResponse(res);
}

export async function createPaciente(paciente: Paciente) {
  const res = await fetch(`${BASE}/pacientes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(paciente),
  });
  return handleResponse(res);
}

export async function createFeedback(feedback: Feedback) {
  const res = await fetch(`${BASE}/feedbacks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(feedback),
  });
  return handleResponse(res);
}

export async function loginUsuario(email: string, senha: string) {
  const res = await fetch(`${BASE}/usuarios/${email}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error("Usuário não encontrado");
  }

  const usuario = await res.json();

  if (usuario.senha !== senha) {
    throw new Error("Senha incorreta");
  }

  return usuario;
}
