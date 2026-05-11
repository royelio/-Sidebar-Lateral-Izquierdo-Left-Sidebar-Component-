import { Coins, CreditCard, User, Gift, Plane } from 'lucide-react';

interface SidebarProps {
  selectedOption: string;
  onSelectOption: (option: string) => void;
  isOpen: boolean;
}

export function Sidebar({ selectedOption, onSelectOption, isOpen }: SidebarProps) {
  const menuItems = [
    { id: 'saldo', label: 'Tu saldo en puntos', icon: Coins },
    { id: 'tarjeta', label: 'Mi tarjeta favorita', icon: CreditCard },
    { id: 'perfil', label: 'Actualiza tu perfil', icon: User },
    { id: 'catalogo', label: 'Catálogo de recompensas', icon: Gift },
    { id: 'viajes', label: 'Viajes en línea', icon: Plane },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen w-64 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-64'
        }`}
      style={{ backgroundColor: '#DDDDDD' }}
    >
      {/* Header con logo */}
      <div className="h-16 flex items-center px-6" style={{ backgroundColor: '#EB0029' }}>
        <h1 className="text-white">Mi Cuenta</h1>
      </div>

      {/* Navigation */}
      <nav className="px-4 pt-6 pb-20 h-[calc(100vh-64px)] overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedOption === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onSelectOption(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isSelected
                    ? 'bg-white/50'
                    : 'hover:bg-white/30'
                    }`}
                  style={{ color: '#0A0A0A' }}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-left">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Copyright footer */}
        <div className="absolute bottom-0 left-0 right-0 px-6 py-4 text-center" style={{ backgroundColor: '#DDDDDD' }}>
          <p style={{ color: '#0A0A0A', fontSize: '11px', lineHeight: '1.4' }}>
            © 2025 Grupo Financiero.<br />
            Derechos reservados
          </p>
        </div>
      </nav>
    </aside>
  );
}