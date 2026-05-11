import { Plane, Hotel, Car, Calendar, MapPin, Users } from 'lucide-react';

export function ViajesEnLinea() {
  const destinos = [
    { name: 'Cancún, México', price: '8,500 pts', image: 'beach resort' },
    { name: 'París, Francia', price: '22,000 pts', image: 'paris eiffel tower' },
    { name: 'Nueva York, USA', price: '18,500 pts', image: 'new york city' },
    { name: 'Tokyo, Japón', price: '25,000 pts', image: 'tokyo city' },
  ];

  return (
    <div>
      <h2 className="mb-6">Viajes en línea</h2>
      
      <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button className="pb-3 px-4 border-b-2 border-indigo-600 text-indigo-600">
            <div className="flex items-center gap-2">
              <Plane className="w-5 h-5" />
              <span>Vuelos</span>
            </div>
          </button>
          <button className="pb-3 px-4 text-gray-600 hover:text-gray-900">
            <div className="flex items-center gap-2">
              <Hotel className="w-5 h-5" />
              <span>Hoteles</span>
            </div>
          </button>
          <button className="pb-3 px-4 text-gray-600 hover:text-gray-900">
            <div className="flex items-center gap-2">
              <Car className="w-5 h-5" />
              <span>Autos</span>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2">Origen</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Ciudad de origen"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Destino</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Ciudad de destino"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Fecha de ida</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Fecha de regreso</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Pasajeros</label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>1 pasajero</option>
              <option>2 pasajeros</option>
              <option>3 pasajeros</option>
              <option>4 pasajeros</option>
              <option>5+ pasajeros</option>
            </select>
          </div>
        </div>

        <button className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors">
          Buscar vuelos
        </button>
      </div>

      <div>
        <h3 className="mb-4">Destinos populares</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinos.map((destino, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="h-48 bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white">
                <Plane className="w-16 h-16 opacity-50" />
              </div>
              <div className="p-4">
                <h4 className="mb-2">{destino.name}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-indigo-600">Desde {destino.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
