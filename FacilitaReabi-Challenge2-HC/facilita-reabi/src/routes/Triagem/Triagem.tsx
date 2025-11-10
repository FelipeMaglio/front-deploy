import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';

import Cabecalho from '../../components/Cabecalho/Cabecalho';
import Menu from '../../components/Navegacao/Navegacao';
import { createPaciente } from '../../services/serviceApi.ts';

const Triagem = () => {
  const { id } = useParams<{ id: string }>();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    telefone: '',
    motivo: '',
    dataNascimento: '', 
    temDispositivo: '',
    temInternet: '',
    usaAplicativos: '',
    temAmbiente: '',
    temDificuldades: '',
    email: '',
    aptidao: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let dataFormatada = '';
      if (formData.dataNascimento) {
        const [ano, mes, dia] = formData.dataNascimento.split('-');
        dataFormatada = `${ano}-${mes}-${dia}`;
      }

      const paciente = {
        nome: formData.nome,
        cpf: formData.cpf,
        telefone: formData.telefone,
        email: formData.email || "",
        dataNascimento: dataFormatada,
        vulnerabilidade: formData.temDificuldades === "sim" ? "Possui" : "Nenhuma",
        aptidao: formData.aptidao || ""
      };

      console.log("Enviando paciente:", paciente);

      await createPaciente(paciente);
      alert("Triagem salva com sucesso!");
    } catch (err) {
      console.error("Erro ao salvar triagem:", err);
      alert("Erro ao salvar triagem. Verifique o servidor e tente novamente.");
    }
  };

  return (
    <div className="flex">
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <div className="flex-1 min-h-screen bg-gray-50">
        <Cabecalho isMenuOpen={isMenuOpen} onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} />

        <div className="p-6 max-w-4xl mx-auto">
          <h2 className="text-xl font-bold mb-6 text-blue-600">
            Triagem do Paciente {id}
          </h2>

          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <ClipboardList className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Triagem</h1>
                <p className="text-gray-600">Preencha seus dados para cadastro</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Completo:
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Digite seu nome completo"
                />
              </div>

              <div>
                <label htmlFor="cpf" className="block text-sm font-medium text-gray-700 mb-2">
                  CPF:
                </label>
                <input
                  type="text"
                  id="cpf"
                  name="cpf"
                  value={formData.cpf}
                  onChange={handleChange}
                  required
                  maxLength={14}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="000.000.000-00"
                />
              </div>

              <div>
                <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone:
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="(00) 00000-0000"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email:
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Digite seu email"
                />
              </div>

              <div>
                <label htmlFor="dataNascimento" className="block text-sm font-medium text-gray-700 mb-2">
                  Data de Nascimento:
                </label>
                <input
                  type="date"
                  id="dataNascimento"
                  name="dataNascimento"
                  value={formData.dataNascimento}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="motivo" className="block text-sm font-medium text-gray-700 mb-2">
                  Motivo da Teleconsulta:
                </label>
                <textarea
                  id="motivo"
                  name="motivo"
                  value={formData.motivo}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Descreva o motivo da sua consulta"
                />
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Vulnerabilidades do Paciente
                </h3>
                <label htmlFor="temDificuldades" className="block text-sm font-medium text-gray-700 mb-2">
                  Descreva suas vulnerabilidades ou dificuldades que possam impactar a teleconsulta:
                </label>
                <textarea
                  id="temDificuldades"
                  name="temDificuldades"
                  value={formData.temDificuldades}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Digite aqui suas vulnerabilidades..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Aptidão do Paciente
                </h3>
                <label htmlFor="aptidao" className="block text-sm font-medium text-gray-700 mb-2">
                  Como você se considera em termos de aptidão?
                </label>
                <textarea
                  id="aptidao"
                  name="aptidao"
                  value={formData.aptidao}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Digite aqui sua autoavaliação de aptidão"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium py-3 px-6 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Salvar Triagem
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Triagem;
