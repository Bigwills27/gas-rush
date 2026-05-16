import { useState } from 'react';
import { Search, MapPin, Users, TrendingUp, Bike } from 'lucide-react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import AdminLayout from '@/components/AdminLayout';
import { useApp } from '@/context/AppContext';

const pinIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-black.png',
  iconSize: [15, 24], iconAnchor: [7, 24], popupAnchor: [0, -24]
});

export default function AdminFleet() {
  const { riders } = useApp();
  const [search, setSearch] = useState('');

  const activeRiders = riders.filter(r => r.status === 'active');
  const totalDeliveries = riders.reduce((sum, r) => sum + r.deliveries, 0);

  const fleetLocations: [number, number][] = [
    [34.0901, -118.4065],
    [34.092, -118.41],
    [34.088, -118.403],
    [34.093, -118.398],
  ];

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold">Fleet Manager</h2>
        <div className="relative w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search riders..."
            className="w-full h-9 pl-9 pr-4 bg-white rounded-xl text-sm outline-none focus:ring-2 focus:ring-black/20 shadow-sm border border-gray-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Left: Rider List */}
        <div className="col-span-2 space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Users size={14} className="text-gray-500" />
                <span className="text-xs text-gray-500">Active</span>
              </div>
              <p className="text-xl font-bold">{activeRiders.length}</p>
              <p className="text-[10px] text-green-600 font-medium">Online now</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={14} className="text-gray-500" />
                <span className="text-xs text-gray-500">Coverage</span>
              </div>
              <p className="text-xl font-bold">98%</p>
              <p className="text-[10px] text-green-600 font-medium">Area covered</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={14} className="text-gray-500" />
                <span className="text-xs text-gray-500">Efficiency</span>
              </div>
              <p className="text-xl font-bold">94%</p>
              <p className="text-[10px] text-green-600 font-medium">This week</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={14} className="text-gray-500" />
                <span className="text-xs text-gray-500">Deliveries</span>
              </div>
              <p className="text-xl font-bold">{totalDeliveries}</p>
              <p className="text-[10px] text-green-600 font-medium">Today</p>
            </div>
          </div>

          {/* Riders Table */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="text-[10px] text-gray-400 uppercase tracking-wider border-b border-gray-100">
                  <th className="text-left px-4 py-3 font-medium">Rider</th>
                  <th className="text-left px-4 py-3 font-medium">ID</th>
                  <th className="text-left px-4 py-3 font-medium">Status</th>
                  <th className="text-left px-4 py-3 font-medium">Deliveries</th>
                  <th className="text-left px-4 py-3 font-medium">Vehicle</th>
                  <th className="text-left px-4 py-3 font-medium">Rating</th>
                  <th className="text-left px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {riders
                  .filter(r => !search || r.name.toLowerCase().includes(search.toLowerCase()))
                  .map(rider => (
                    <tr key={rider.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <img src={rider.avatar} alt={rider.name} className="w-7 h-7 rounded-full object-cover" />
                          <span className="text-xs font-semibold">{rider.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500">{rider.riderId}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit ${
                          rider.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {rider.status === 'active' && <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />}
                          {rider.status === 'active' ? 'Active' : 'Offline'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold">{rider.deliveries}</span>
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-black rounded-full transition-all"
                              style={{ width: `${rider.deliveryBar}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Bike size={10} className="text-gray-500" />
                          <span className="text-xs">{rider.vehicle}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-0.5">
                          <span className="text-xs font-semibold">{rider.rating}</span>
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="black"><path d="M4 0l1 2.5L8 3l-2 2L6.5 8 4 6.5 1.5 8 2 5 0 3l2.5-.5L4 0z"/></svg>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-[10px] font-semibold text-gray-500 hover:text-black px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Map & Stats */}
        <div className="space-y-4">
          {/* Coverage Map */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-50">
              <h3 className="text-sm font-bold">Real-Time Coverage</h3>
              <span className="text-[10px] font-semibold px-2 py-0.5 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> Live
              </span>
            </div>
            <div className="h-64">
              <MapContainer center={[34.0901, -118.4065]} zoom={12} className="h-full w-full" zoomControl={false}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                {fleetLocations.map((pos, i) => (
                  <Marker key={i} position={pos} icon={pinIcon} />
                ))}
              </MapContainer>
            </div>
          </div>

          {/* Fleet Pulse */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="text-sm font-bold mb-3">Fleet Pulse</h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-500">Fleet Capacity</span>
                  <span className="font-semibold">{activeRiders.length}/{riders.length} Active</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-black rounded-full transition-all" style={{ width: '75%' }} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-green-50 rounded-xl p-3">
                  <p className="text-lg font-bold text-green-700">98%</p>
                  <p className="text-[10px] text-green-600">On-Time Rate</p>
                </div>
                <div className="bg-red-50 rounded-xl p-3">
                  <p className="text-lg font-bold text-red-700">2</p>
                  <p className="text-[10px] text-red-600">Flagged Issues</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
