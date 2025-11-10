import { Menu, X, Heart } from 'lucide-react';

interface CabecalhoProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

const Cabecalho = ({ onMenuToggle, isMenuOpen }: CabecalhoProps) => {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo e Título */}
          <div className="flex items-center gap-3">
            <button
              onClick={onMenuToggle}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors md:hidden"
              aria-label="Menu de navegação"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-700" />
              ) : (
                <Menu className="h-6 w-6 text-gray-700" />
              )}
            </button>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">
                FacilitaReabi
                </h1>
                <p className="text-sm text-gray-600 hidden md:block">
                  IMREA-HCFMUSP
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Cabecalho;