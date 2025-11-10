import { NavLink } from 'react-router-dom';
import { 
  Home,  
  MessageSquare, 
  HelpCircle, 
  Users, 
  Stethoscope,
  ClipboardList,
  X,
  Info
} from 'lucide-react';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const Menu = ({ isOpen, onClose }: MenuProps) => {
  const menuItems = [
    {
      title: 'Início',
      path: '/clientes',
      icon: Home,
      description: 'Página principal'
    },
    {
      title: 'Triagem',
      path: '/clientes/triagem/id:',
      icon: ClipboardList,
      description: 'Cadastro de pacientes'
    },
    {
      title: 'Consultas',
      path: '/clientes/consultas',
      icon: Stethoscope,
      description: 'Especialidades e agendamentos'
    },
    {
      title: 'Perguntas Frequentes',
      path: '/clientes/faq',
      icon: HelpCircle,
      description: 'Tire suas dúvidas'
    },
    {
      title: 'Feedbacks',
      path: '/clientes/feedbacks',
      icon: MessageSquare,
      description: 'Envie sua opinião'
    },
    {
      title: 'Equipe',
      path: '/clientes/integrantes',
      icon: Users,
      description: 'Conheça nossa equipe'
    },
    {
      title: 'Sobre',
      path: '/clientes/sobre',
      icon: Info,
      description: 'Sobre o projeto'
    }
  ];

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-80 bg-white border-r border-gray-200 shadow-lg
        transform transition-transform duration-300 ease-in-out z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:w-72
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Menu Principal
                </h2>
                <p className="text-sm text-gray-500">
                  Navegue pelas opções
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors md:hidden"
                aria-label="Fechar menu"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
                        : 'text-gray-700 hover:bg-gray-100 hover:shadow-sm'
                    }`
                  }
                >
                  <IconComponent className="h-5 w-5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium">{item.title}</div>
                    <div className={`text-sm ${
                      window.location.pathname === item.path 
                        ? 'text-white/80' 
                        : 'text-gray-500 group-hover:text-gray-600'
                    }`}>
                      {item.description}
                    </div>
                  </div>
                </NavLink>
              );
            })}
          </nav>

          <div className="p-4 border-t border-gray-200 bg-gray-50/80">
            <div className="text-center text-sm text-gray-500">
              <p className="font-medium text-gray-800 mb-1">FacilitaReabi</p>
              <p>IMREA - HCFMUSP</p>
              <p className="mt-2 text-xs">
                Facilitando o acesso às teleconsultas
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Menu;