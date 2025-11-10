import { useState } from 'react';
import {
  MessageSquare,
  Send,
  Star,
  ThumbsUp,
  AlertCircle,
  Heart
} from 'lucide-react';
import Cabecalho from '../../components/Cabecalho/Cabecalho';
import Menu from '../../components/Navegacao/Navegacao';
import { createFeedback } from '../../services/serviceApi.ts';

const Feedbacks = () => {
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(0);
  const [category, setCategory] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = [
    { id: 'consulta', name: 'Qualidade da Consulta', icon: ThumbsUp },
    { id: 'tecnico', name: 'Problemas Técnicos', icon: AlertCircle },
    { id: 'agendamento', name: 'Processo de Agendamento', icon: MessageSquare },
    { id: 'sugestao', name: 'Sugestões de Melhoria', icon: Star },
    { id: 'elogio', name: 'Elogios e Reconhecimento', icon: Heart }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const novoFeedback = {
        nome: name,
        email,
        categoria: category,
        avaliacao: rating,
        mensagem: feedback,
      };
      await createFeedback(novoFeedback);
      setSubmitted(true);
      setFeedback('');
      setRating(0);
      setCategory('');
      setName('');
      setEmail('');
    } catch (err) {
      console.error("Erro ao enviar feedback:", err);
      alert("Erro ao enviar feedback. Verifique o servidor e tente novamente.");
    }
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
                <MessageSquare className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                Feedbacks
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sua opinião é fundamental para melhorarmos continuamente nossos serviços.
              Compartilhe sua experiência, sugestões ou dúvidas conosco.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {submitted ? (
              <div className="card-medical text-center py-12">
                <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-full mx-auto mb-6">
                  <Send className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Feedback Enviado com Sucesso!
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Agradecemos imensamente por compartilhar sua opinião conosco.
                  Seu feedback é essencial para continuarmos melhorando nossos serviços.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card-medical">
                <h2 className="text-2xl font-bold text-foreground mb-8">
                  Compartilhe sua Experiência
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-medical w-full py-3 px-4 text-base"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      E-mail
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-medical w-full py-3 px-4 text-base"
                      placeholder="seu.email@exemplo.com"
                    />
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-foreground mb-4">
                    Categoria do Feedback *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {categories.map((cat) => {
                      const Icon = cat.icon;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setCategory(cat.id)}
                          className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all text-left ${
                            category === cat.id
                              ? 'border-primary bg-primary shadow-lg scale-105'
                              : 'border-card-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          <Icon className="h-6 w-6 flex-shrink-0" />
                          <span className="text-sm font-medium">{cat.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-foreground mb-4">
                    Como você avalia nosso serviço? *
                  </label>
                  <div className="flex gap-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 transition-colors"
                      >
                        <Star
                          className={`h-10 w-10 ${
                            star <= rating
                              ? 'text-warning fill-current'
                              : 'text-muted-foreground'
                          }`}
                        />
                      </button>
                    ))}
                    {rating > 0 && (
                      <span className="ml-4 text-sm text-muted-foreground flex items-center">
                        {rating === 1 && "Muito insatisfeito"}
                        {rating === 2 && "Insatisfeito"}
                        {rating === 3 && "Neutro"}
                        {rating === 4 && "Satisfeito"}
                        {rating === 5 && "Muito satisfeito"}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Sua Mensagem *
                  </label>
                  <textarea
                    required
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={8}
                    className="input-medical w-full min-h-[200px] py-3 px-4 text-base resize-none"
                    placeholder="Compartilhe detalhes sobre sua experiência, sugestões ou dúvidas..."
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Mínimo 20 caracteres • Máximo 1000 caracteres
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={!feedback || !category || !rating || !name || feedback.length < 20}
                  className={`w-full py-4 px-6 rounded-lg border-2 font-semibold text-lg transition-all active:scale-95 inline-flex items-center justify-center gap-2
                    ${
                      !feedback || !category || !rating || !name || feedback.length < 20
                        ? "border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "border-primary bg-primary/10 text-primary hover:bg-primary hover:text-white"
                    }`}
                >
                  <Send className="h-5 w-5" />
                  Enviar Feedback
                </button>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  Seus dados são tratados com total confidencialidade conforme nossa política de privacidade.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedbacks;