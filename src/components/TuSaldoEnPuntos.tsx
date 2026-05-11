import { TrendingUp, ArrowUpRight } from 'lucide-react';

export function TuSaldoEnPuntos() {
  return (
    <div>
      <h2 className="mb-6">Tu saldo en puntos</h2>
      
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 text-white mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-indigo-200 mb-2">Puntos disponibles</p>
            <p className="text-4xl">25,840</p>
          </div>
          <div className="bg-white/20 rounded-full p-3">
            <TrendingUp className="w-8 h-8" />
          </div>
        </div>
        <div className="flex items-center gap-2 text-indigo-100">
          <ArrowUpRight className="w-4 h-4" />
          <span>+2,340 puntos este mes</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <p className="text-gray-600 mb-2">Puntos ganados</p>
          <p className="text-2xl text-gray-900">48,230</p>
        </div>
        
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <p className="text-gray-600 mb-2">Puntos canjeados</p>
          <p className="text-2xl text-gray-900">22,390</p>
        </div>
        
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <p className="text-gray-600 mb-2">Próximos a vencer</p>
          <p className="text-2xl text-gray-900">1,200</p>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="mb-4">Historial reciente</h3>
        <div className="space-y-4">
          {[
            { description: 'Compra en Supermercado', points: '+340', date: '20 Nov 2025' },
            { description: 'Canjeo: Cupón de descuento', points: '-500', date: '18 Nov 2025' },
            { description: 'Compra en Restaurante', points: '+120', date: '15 Nov 2025' },
            { description: 'Compra en Gasolinera', points: '+280', date: '12 Nov 2025' },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div>
                <p className="text-gray-900">{item.description}</p>
                <p className="text-gray-500">{item.date}</p>
              </div>
              <p className={item.points.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                {item.points} pts
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
