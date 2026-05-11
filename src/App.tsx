import { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ContentHeader } from './components/ContentHeader';
import { TuSaldoEnPuntos } from './components/TuSaldoEnPuntos';
import { MiTarjetaFavorita } from './components/MiTarjetaFavorita';
import { ActualizaTuPerfil } from './components/ActualizaTuPerfil';
import { CatagogoRecompensas } from './components/CatalogoRecompensas';
import { ViajesEnLinea } from './components/ViajesEnLinea';

export default function App() {
  const [selectedOption, setSelectedOption] = useState('saldo');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const handler = (e) => {
      console.log("Evento recibido desde product:", e.detail);
      setSelectedOption('cart');
    };

    document.addEventListener("open-cart", handler);

    return () => document.removeEventListener("open-cart", handler);
  }, []);

  const renderContent = () => {
    switch (selectedOption) {
      case 'saldo':
        return <TuSaldoEnPuntos />;
      case 'tarjeta':
        return <MiTarjetaFavorita />;
      case 'perfil':
        return <ActualizaTuPerfil />;
      case 'catalogo':
        return <mf-pdp />;
      case 'cart':
        return <mf-cart />;
      case 'viajes':
        return <ViajesEnLinea />;
      default:
        return <TuSaldoEnPuntos />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        selectedOption={selectedOption}
        onSelectOption={setSelectedOption}
        isOpen={sidebarOpen}
      />
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <ContentHeader onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <div className="p-8">
          <div className="menu">
            {(selectedOption === 'catalogo' || selectedOption === 'cart') && (
              <mf-menu />
            )}
          </div>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}