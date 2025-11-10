import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ArrowLeft, MessageCircle, RefreshCw } from 'lucide-react';

const ERROR = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-8">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          
          <div className="mb-8">
            <div className="text-9xl mb-4">🚫</div>
            <h1 className="text-6xl md:text-8xl font-bold text-primary mb-2">
              404
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Página não encontrada
            </h2>
          </div>

          <div className="card-medical mb-8">
            <p className="text-lg text-muted-foreground mb-4">
              Ops! A página que você está procurando não existe ou pode ter sido movida.
            </p>
            <p className="text-muted-foreground">
              <strong>Caminho tentado:</strong> {location.pathname}
            </p>
          </div>

          <div className="card-medical mb-8 text-left">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Possíveis causas:
            </h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>URL digitada incorretamente</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Link quebrado ou desatualizado</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Página removida ou reestruturada</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Problemas temporários no servidor</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link 
              to="/clientes"
              className="btn-medical inline-flex items-center gap-2"
            >
              <Home className="h-5 w-5" />
              Voltar ao Início
            </Link>
            
            <button 
              onClick={() => window.history.back()}
              className="btn-medical-secondary inline-flex items-center gap-2"
            >
              <ArrowLeft className="h-5 w-5" />
              Página Anterior
            </button>
            
            <button 
              onClick={handleReload}
              className="btn-medical-secondary inline-flex items-center gap-2"
            >
              <RefreshCw className="h-5 w-5" />
              Recarregar
            </button>
          </div>

          <div className="card-medical">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Páginas mais acessadas:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link 
                to="/clientes/consultas"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left"
              >
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                  📅
                </div>
                <div>
                  <div className="font-medium text-foreground">Consultas</div>
                  <div className="text-sm text-muted-foreground">Agendar teleconsultas</div>
                </div>
              </Link>
              
              <Link 
                to="/clientes/faq"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left"
              >
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                  ❓
                </div>
                <div>
                  <div className="font-medium text-foreground">FAQ</div>
                  <div className="text-sm text-muted-foreground">Perguntas frequentes</div>
                </div>
              </Link>
              
              <Link 
                to="/feedbacks"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left"
              >
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                  💬
                </div>
                <div>
                  <div className="font-medium text-foreground">Feedbacks</div>
                  <div className="text-sm text-muted-foreground">Enviar opiniões</div>
                </div>
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <div className="card-medical bg-muted/30">
              <MessageCircle className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-2">
                Precisa de ajuda?
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Se você continua tendo problemas, entre em contato conosco.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a 
                  href="tel:(11)5180-7000"
                  className="btn-medical-secondary inline-flex items-center gap-2"
                >
                  📞 (11) 5180-7000
                </a>
                <Link 
                  to="/feedbacks"
                  className="btn-medical-secondary inline-flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Reportar Problema
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ERROR;