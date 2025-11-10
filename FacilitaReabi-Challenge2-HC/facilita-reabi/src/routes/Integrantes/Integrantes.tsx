import { useState } from 'react';
import { Users, Github, Linkedin } from 'lucide-react';
import Menu from '../../components/Navegacao/Navegacao';

import felipeFoto from '../../assets/lelepe.jpeg';
import vitoriaFoto from '../../assets/vava.jpeg';
import mateusFoto from '../../assets/momo.jpeg';

const Integrantes = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const equipe = [
    {
      nome: 'Felipe Maglio Filho',
      rm: 'RM563512',
      turma: '1TDSPJ',
      foto: felipeFoto,
      contato: {
        github: 'FelipeMaglio',
        linkedin: 'felipe-maglio-filho-aa950a367'
      }
    },
    {
      nome: 'Vitória Valentina Maglio',
      rm: 'RM563509',
      turma: '1TDSPJ',
      foto: vitoriaFoto,
      contato: {
        github: 'VitoriaMaglio',
        linkedin: 'vit%C3%B3ria-valentina-maglio-8379a2354'
      }
    },
    {
      nome: 'Mateus Granja dos Santos',
      rm: 'RM564930',
      turma: '1TDSPJ',
      foto: mateusFoto,
      contato: {
        github: 'mateusgs1',
        linkedin: 'mateus-g-santos-3a93a92ba'
      }
    }
  ];

  return (
    <div className="min-h-screen flex">
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <div className="flex-1 py-8">
        <div className="container mx-auto px-4">

          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-600 rounded-xl">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Nossa Equipe
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {equipe.map((membro, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="mb-4">
                  <div className="w-32 h-32 mx-auto bg-gray-200 rounded-full flex items-center justify-center">
                    {membro.foto ? (
                      <img
                        src={membro.foto}
                        alt={membro.nome}
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <Users className="h-16 w-16 text-gray-400" />
                    )}
                  </div>
                </div>

                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {membro.nome}
                  </h3>
                  <p className="text-blue-600 font-medium">{membro.rm}</p>
                  <p className="text-blue-600 font-medium">{membro.turma}</p>
                </div>

                <div className="flex justify-center gap-4 pt-4 border-t border-gray-200">
                  <a
                    href={`https://github.com/${membro.contato.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="h-5 w-5 text-gray-600 hover:text-gray-900" />
                  </a>
                  <a
                    href={`https://linkedin.com/in/${membro.contato.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5 text-gray-600 hover:text-gray-900" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Integrantes;
