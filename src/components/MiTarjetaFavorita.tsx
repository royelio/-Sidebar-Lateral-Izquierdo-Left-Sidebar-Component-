import { CreditCard, Star, ShoppingBag } from 'lucide-react';

export function MiTarjetaFavorita() {
  return (
    <div>
      <h2 className="mb-6">Mi tarjeta favorita</h2>
      
      <div className="max-w-md">
        <div className="bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl p-8 text-white mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-12">
              <CreditCard className="w-8 h-8" />
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
            </div>
            
            <div className="mb-6">
              <p className="text-gray-300 mb-2">Número de tarjeta</p>
              <p className="text-xl tracking-wider">•••• •••• •••• 4829</p>
            </div>
            
            <div className="flex items-end justify-between">
              <div>
                <p className="text-gray-300 mb-1">Titular</p>
                <p>JUAN PÉREZ GARCÍA</p>
              </div>
              <div>
                <p className="text-gray-300 mb-1">Vence</p>
                <p>12/28</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
          <h3 className="mb-4">Beneficios de tu tarjeta</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="bg-green-100 rounded-full p-1 mt-0.5">
                <ShoppingBag className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-gray-900">3 puntos por cada $1</p>
                <p className="text-gray-600">En compras de supermercado</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                <ShoppingBag className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-gray-900">2 puntos por cada $1</p>
                <p className="text-gray-600">En compras en línea</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-purple-100 rounded-full p-1 mt-0.5">
                <ShoppingBag className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <p className="text-gray-900">1 punto por cada $1</p>
                <p className="text-gray-600">En todas las demás compras</p>
              </div>
            </li>
          </ul>
        </div>

        <button className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors">
          Cambiar tarjeta favorita
        </button>
      </div>
    </div>
  );
}
