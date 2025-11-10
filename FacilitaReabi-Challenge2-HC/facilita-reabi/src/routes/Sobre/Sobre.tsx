import { useState } from 'react';
import { Info, Target, Users, Heart, Award, Calendar } from 'lucide-react';
import Menu from '../../components/Navegacao/Navegacao';

const Sobre = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex">
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <div className="flex-1 min-h-screen bg-gray-50/80">
        <section className="bg-gradient-to-br from-blue-500 to-green-500 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="flex items-center justify-center w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Info className="h-8 w-8" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold">
                  Sobre o FacilitaReabi
                </h1>
              </div>
              <p className="text-xl text-white/90">
                Conheça mais sobre nossa plataforma e missão
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex-shrink-0">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-3">
                      O que é o FacilitaReabi?
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      O <strong>FacilitaReabi</strong> é uma plataforma digital desenvolvida para facilitar o acesso 
                      dos pacientes às teleconsultas do Instituto de Medicina Física e Reabilitação (IMREA) 
                      do Hospital das Clínicas da Faculdade de Medicina da Universidade de São Paulo (HCFMUSP).
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Nossa missão é tornar o atendimento em reabilitação mais acessível, eliminando barreiras 
                      geográficas e proporcionando maior comodidade aos pacientes que necessitam de 
                      acompanhamento contínuo em especialidades como Fisioterapia, Fonoaudiologia, 
                      Terapia Ocupacional, Psicologia e outras áreas da reabilitação.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex-shrink-0">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-3">
                      Nossa Missão
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                      Democratizar o acesso aos serviços de reabilitação de excelência do IMREA-HCFMUSP, 
                      utilizando tecnologia para aproximar pacientes e profissionais de saúde, garantindo 
                      continuidade no tratamento com a mesma qualidade do atendimento presencial.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  Principais Recursos
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg flex-shrink-0 mt-1">
                      <Calendar className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">
                        Agendamento Simplificado
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Sistema intuitivo para agendar, reagendar ou cancelar suas teleconsultas 
                        de forma rápida e prática.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg flex-shrink-0 mt-1">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">
                        Múltiplas Especialidades
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Acesso a diversos profissionais especializados em reabilitação, 
                        incluindo fisioterapeutas, fonoaudiólogos, terapeutas ocupacionais e psicólogos.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg flex-shrink-0 mt-1">
                      <Info className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">
                        Informações e Suporte
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Central de comunicados, perguntas frequentes e canal de feedback 
                        para garantir uma experiência completa e satisfatória.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  IMREA - HCFMUSP
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  O <strong>Instituto de Medicina Física e Reabilitação</strong> do Hospital das Clínicas 
                  da Faculdade de Medicina da USP é referência nacional e internacional em reabilitação, 
                  oferecendo tratamento multidisciplinar de alta complexidade para pacientes com 
                  deficiências físicas, cognitivas e sensoriais.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Com uma equipe altamente qualificada e infraestrutura moderna, o IMREA se destaca 
                  pela excelência no cuidado, pesquisa e ensino na área de medicina física e reabilitação.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Sobre;
