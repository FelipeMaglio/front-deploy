export interface Usuario {
  id?: number;
  login: string;
  senha: string;
}

export interface Paciente {
  id_paciente?: number;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  vulnerabilidade?: string;
  aptidao?: string;
}

export interface Feedback {
  id?: number;
  nome: string;
  email: string;
  categoria: string;
  avaliacao: number;
  mensagem: string;
}
