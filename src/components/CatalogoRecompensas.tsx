import { Gift, ShoppingBag, Coffee, Smartphone, Tag } from 'lucide-react';

export function CatagogoRecompensas() {
  const recompensas = [
    {
      id: 1,
      title: 'Cupón de descuento 20%',
      points: 500,
      icon: Tag,
      category: 'Descuentos',
      color: 'bg-red-100 text-red-600'
    },
    {
      id: 2,
      title: 'Café gratis',
      points: 300,
      icon: Coffee,
      category: 'Alimentos',
      color: 'bg-amber-100 text-amber-600'
    },
    {
      id: 3,
      title: 'Vale de $500 en tiendas',
      points: 2500,
      icon: ShoppingBag,
      category: 'Compras',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 4,
      title: 'Accesorios para smartphone',
      points: 1800,
      icon: Smartphone,
      category: 'Tecnología',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      id: 5,
      title: 'Cupón de descuento 15%',
      points: 350,
      icon: Tag,
      category: 'Descuentos',
      color: 'bg-red-100 text-red-600'
    },
    {
      id: 6,
      title: 'Vale de $1000 en tiendas',
      points: 4800,
      icon: ShoppingBag,
      category: 'Compras',
      color: 'bg-blue-100 text-blue-600'
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2>Catálogo de recompensas</h2>
        <div className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-lg">
          <span>Tu saldo: 25,840 pts</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex gap-3 flex-wrap">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Todas</button>
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Descuentos</button>
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Alimentos</button>
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Compras</button>
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Tecnología</button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recompensas.map((recompensa) => {
          const Icon = recompensa.icon;
          const canAfford = 25840 >= recompensa.points;
          
          return (
            <div key={recompensa.id} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className={`w-12 h-12 ${recompensa.color} rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              
              <p className="text-gray-600 mb-2">{recompensa.category}</p>
              <h3 className="mb-4">{recompensa.title}</h3>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-indigo-600" />
                  <span className="text-indigo-600">{recompensa.points.toLocaleString()} pts</span>
                </div>
                {canAfford && (
                  <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-sm">Disponible</span>
                )}
              </div>
              
              <button 
                className={`w-full py-3 px-6 rounded-lg transition-colors ${
                  canAfford
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
                disabled={!canAfford}
              >
                {canAfford ? 'Canjear' : 'Puntos insuficientes'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
