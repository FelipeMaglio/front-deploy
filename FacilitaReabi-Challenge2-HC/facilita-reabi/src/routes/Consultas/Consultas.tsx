import { useState } from "react";
import { Link } from "react-router-dom";

import Cabecalho from "../../components/Cabecalho/Cabecalho";
import Menu from "../../components/Navegacao/Navegacao";

import psicologiaImg from "../../assets/psicologia.png";
import fisioImg from "../../assets/fisio.png";
import fonoImg from "../../assets/fono.png";

const especialidades = [
  {
    titulo: "Psicologia",
    descricao: "Apoio emocional e orientação para saúde mental, ajudando a lidar com estresse, ansiedade e bem-estar.",
    imagem: psicologiaImg,
  },
  {
    titulo: "Fisioterapia",
    descricao: "Reabilitação e prevenção de lesões, melhorando sua qualidade de vida.",
    imagem: fisioImg,
  },
  {
    titulo: "Fonoaudiologia",
    descricao: "Tratamento da comunicação, fala, voz e deglutição, promovendo melhor interação e saúde.",
    imagem: fonoImg,
  }
];

export default function Consultas() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex">
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <div className="flex-1">
        <Cabecalho
          isMenuOpen={isMenuOpen}
          onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
        />

        <main className="max-w-6xl mx-auto p-6 mt-6">
          <h2 className="text-2xl font-bold text-center text-blue-900 mb-8">
            Especializações do Hospital
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {especialidades.map((esp, idx) => (
              <div key={idx} className="bg-white rounded shadow p-4">
                <img
                  src={esp.imagem}
                  alt={esp.titulo}
                  className="w-full h-40 object-cover rounded mb-4"
                />
                <h3 className="text-xl font-semibold">{esp.titulo}</h3>
                <p className="text-gray-600 text-sm mt-2">{esp.descricao}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/clientes/triagem/id:"
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded text-lg font-semibold inline-block"
            >
              Marque uma teleconsulta
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
