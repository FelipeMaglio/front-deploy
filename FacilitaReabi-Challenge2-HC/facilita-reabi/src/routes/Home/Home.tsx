import { useState } from "react";
import { 
  Calendar, 
  Network,  
  MessageSquare, 
  ArrowRight, 
  CheckCircle,
  Stethoscope,
  Heart,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Cabecalho from "../../components/Cabecalho/Cabecalho";
import Rodape from "../../components/Rodapé/Rodapé";
import Menu from "../../components/Navegacao/Navegacao";

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <div className="flex-1 flex flex-col">
        <Cabecalho 
          isMenuOpen={isMenuOpen} 
          onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} 
        />

        <section 
          className="relative bg-gradient-to-br from-blue-500/90 to-green-500/80 text-white py-16 md:py-24 overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(59, 130, 246, 0.9), rgba(16, 185, 129, 0.8)), url()`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="flex items-center justify-center w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Heart className="h-8 w-8" />
                </div>
                <h1 className="text-4xl md:text-6xl font-bold">
                  FacilitaReabi
                </h1>
              </div>
              
              <p className="text-xl md:text-2xl text-white/90 mb-4">
                IMREA - HCFMUSP
              </p>
              
              <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
                Bem-vindo ao portal que facilita o acesso às teleconsultas do 
                Instituto de Medicina Física e Reabilitação. 
                Aqui você encontra tudo o que precisa para participar das suas consultas online.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  to="/clientes/consultas"
                  className="px-6 py-3 rounded-lg font-medium transition-all duration-300 bg-white text-blue-500 hover:bg-white/90 shadow-sm hover:shadow-md active:scale-95 inline-flex items-center gap-2"
                >
                  <Calendar className="h-5 w-5" />
                  Agende sua Consulta
                  <ArrowRight className="h-4 w-4" />
                </Link>
                
                <Link 
                  to="/clientes/faq"
                  className="px-6 py-3 rounded-lg font-medium transition-all duration-300 bg-white/10 text-white border border-white/20 hover:bg-white/20 shadow-sm hover:shadow-md inline-flex items-center gap-2"
                >
                  <Network className="h-5 w-5" />
                  Conheça as Teleconsultas
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50/80">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Como podemos ajudar você?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Nossa plataforma foi desenvolvida para tornar suas teleconsultas 
                simples, acessíveis e sem complicações.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 group hover:scale-105 text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl mx-auto mb-6">
                  <Calendar className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  Agendamento Fácil
                </h3>
                <p className="text-gray-600 mb-6">
                  Agende, reagende ou cancele suas teleconsultas de forma rápida e intuitiva.
                </p>
                <Link 
                  to="/clientes/triagem/id:"
                  className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium"
                >
                  Acessar Agendamento
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 group hover:scale-105 text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl mx-auto mb-6">
                  <Stethoscope className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  Múltiplas Especialidades
                </h3>
                <p className="text-gray-600 mb-6">
                  Psicologia, Fisioterapia, Fonoaudiologia e outras especialidades disponíveis.
                </p>
                <Link 
                  to="/clientes/consultas"
                  className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium"
                >
                  Ver Especialidades
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 group hover:scale-105 text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl mx-auto mb-6">
                  <MessageSquare className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  Suporte Completo
                </h3>
                <p className="text-gray-600 mb-6">
                  Tire dúvidas, envie feedbacks e receba ajuda durante todo o processo.
                </p>
                <Link 
                  to="/clientes/feedbacks"
                  className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium"
                >
                  Acessar Suporte
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Vantagens das Teleconsultas
                </h2>
                <p className="text-lg text-gray-600">
                  Descubra como as consultas online podem facilitar seu tratamento
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[ 
                  { title: 'Acesso de Qualquer Lugar', description: 'Participe da consulta de casa, do trabalho ou de qualquer local com internet' },
                  { title: 'Economia de Tempo', description: 'Elimine deslocamentos e tempo de espera, focando apenas no seu tratamento' },
                  { title: 'Mesmo Cuidado Médico', description: 'Receba atendimento de qualidade com os mesmos profissionais do IMREA' },
                  { title: 'Flexibilidade de Horários', description: 'Mais opções de horários disponíveis para se adequar à sua rotina' },
                  { title: 'Segurança e Privacidade', description: 'Plataforma segura que garante a confidencialidade das suas informações' },
                  { title: 'Fácil de Usar', description: 'Interface intuitiva desenvolvida pensando na acessibilidade de todos' }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Pronto para começar?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Dê o primeiro passo para tornar suas consultas médicas mais práticas e acessíveis.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  to="/clientes/consultas"
                  className="px-6 py-3 rounded-lg font-medium transition-all duration-300 bg-blue-500 text-white hover:bg-blue-600 shadow-sm hover:shadow-md active:scale-95 inline-flex items-center gap-2"
                >
                  <Calendar className="h-5 w-5" />
                  Marcar Consulta
                </Link>
                
                <Link 
                  to="/clientes/faq"
                  className="px-6 py-3 rounded-lg font-medium transition-all duration-300 bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200 shadow-sm hover:shadow-md inline-flex items-center gap-2"
                >
                  <MessageSquare className="h-5 w-5" />
                  Tirar Dúvidas
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Rodape /> 
      </div>
    </div>
  );
};

export default Home;