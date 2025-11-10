import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Smartphone,
  CreditCard,
  FileText
} from 'lucide-react';

import Cabecalho from '../../components/Cabecalho/Cabecalho';
import Menu from '../../components/Navegacao/Navegacao';

const Faq = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "O que é uma teleconsulta?",
      answer: "A teleconsulta é uma consulta médica realizada à distância...",
      icon: HelpCircle
    },
    {
      question: "Preciso baixar algum aplicativo?",
      answer: "Sim! Você precisa baixar o aplicativo 'Portal do Paciente HC'...",
      icon: Smartphone
    },
    {
      question: "A consulta é gratuita?",
      answer: "Sim, as teleconsultas do IMREA-HCFMUSP são totalmente gratuitas...",
      icon: CreditCard
    },
    {
      question: "Quais informações preciso para a consulta?",
      answer: "Tenha em mãos: seu documento de identidade (RG ou CPF)...",
      icon: FileText
    },
    {
      question: "Quais especialidades estão disponíveis?",
      answer: "No IMREA oferecemos teleconsultas em: Fisioterapia...",
      icon: HelpCircle
    },
    {
      question: "Como funciona o agendamento?",
      answer: "O agendamento pode ser feito pelo Portal do Paciente HC...",
      icon: HelpCircle
    },
    {
      question: "E se eu precisar cancelar ou remarcar?",
      answer: "Você pode cancelar ou remarcar sua consulta até 24 horas antes...",
      icon: HelpCircle
    },
    {
      question: "Preciso de internet muito rápida?",
      answer: "Uma conexão básica de internet já é suficiente...",
      icon: HelpCircle
    },
    {
      question: "O que fazer se tiver problemas técnicos?",
      answer: "Em caso de problemas técnicos, entre em contato imediatamente...",
      icon: HelpCircle
    },
    {
      question: "A teleconsulta substitui a consulta presencial?",
      answer: "Não em todos os casos. Para alguns procedimentos...",
      icon: HelpCircle
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="flex">
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <div className="flex-1 min-h-screen py-8">
        <Cabecalho
          isMenuOpen={isMenuOpen}
          onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
        />

        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl">
                <HelpCircle className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                Perguntas Frequentes
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Encontre respostas para as dúvidas mais comuns sobre teleconsultas e 
              como usar nossos serviços. Se não encontrar sua resposta, entre em contato conosco!
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => {
              const IconComponent = faq.icon;
              const isOpen = openFaq === index;

              return (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center gap-4 p-6 text-left hover:bg-gray-50/80 transition-colors"
                  >
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {faq.question}
                      </h3>
                    </div>

                    <div className="flex-shrink-0">
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6">
                      <div className="ml-16 pt-4 border-t border-gray-200">
                        <p className="text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-16 max-w-2xl mx-auto">
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 text-center bg-gradient-to-br from-gray-50 to-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Ainda tem dúvidas?
              </h2>
              <p className="text-gray-600 mb-6">
                Nossa equipe está pronta para ajudar você com qualquer questão sobre 
                teleconsultas ou uso da plataforma.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:(11)5180-7000"
                  className="px-6 py-3 rounded-lg font-medium transition-all duration-300 bg-blue-500 text-white hover:bg-blue-600 shadow-sm hover:shadow-md active:scale-95 inline-flex items-center gap-2"
                >
                  📞 (11) 5180-7000
                </a>
                <a 
                  href="/clientes/feedbacks"
                  className="px-6 py-3 rounded-lg font-medium transition-all duration-300 bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200 shadow-sm hover:shadow-md inline-flex items-center gap-2"
                >
                  💬 Enviar Mensagem
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;