import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, User, Fuel, Zap, CreditCard, FileText, Clock, ChevronRight } from 'lucide-react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';

const pinIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-black.png',
  iconSize: [20, 32], iconAnchor: [10, 32], popupAnchor: [0, -32]
});

export default function OrderSetup() {
  const navigate = useNavigate();
  const [fuelAmount, setFuelAmount] = useState(45);
  const pricePerLiter = 1.74;
  const estimatedPrice = (fuelAmount * pricePerLiter).toFixed(2);

  const markers: [number, number][] = [
    [34.0901, -118.4065],
    [34.092, -118.41],
    [34.088, -118.403],
  ];

  return (
    <div className="min-h-screen bg-[#f3f4f6] pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/home')} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold tracking-tight">GasRush</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative">
            <Bell size={20} className="text-gray-700" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-black rounded-full" />
          </button>
          <button onClick={() => navigate('/profile')}>
            <User size={20} className="text-gray-700" />
          </button>
        </div>
      </div>

      <div className="px-5">
        <h2 className="text-lg font-bold mb-0.5">New Order</h2>
        <p className="text-xs text-gray-500 mb-4">Select your fuel amount and delivery location</p>

        {/* Fuel Amount Card */}
        <div className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold mb-1">Fill Amount</p>
              <p className="text-2xl font-bold">{fuelAmount} <span className="text-base font-medium text-gray-500">Liters</span></p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-500">Estimated Price</p>
              <p className="text-lg font-bold">${estimatedPrice}</p>
            </div>
          </div>

          {/* Slider */}
          <div className="mb-3">
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={fuelAmount}
              onChange={e => setFuelAmount(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-black"
            />
            <div className="flex justify-between mt-1">
              {['10L', '25L', '50L', '75L', '100L'].map(l => (
                <span key={l} className="text-[10px] text-gray-400">{l}</span>
              ))}
            </div>
          </div>

          {/* Fuel Type */}
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl">
              <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center">
                <Fuel size={14} className="text-white" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Fuel Type</p>
                <p className="text-xs font-bold">Premium 98</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl">
              <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center">
                <Zap size={14} className="text-white" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Octane</p>
                <p className="text-xs font-bold">98 RON</p>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-3">
          <div className="p-4 pb-2">
            <div className="flex items-center justify-between mb-1">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Delivery Address</p>
              <button className="text-xs font-medium text-gray-700 hover:text-black">Edit</button>
            </div>
            <p className="text-sm font-medium">248 North Beverly Drive, Beverly Hills</p>
          </div>
          <div className="h-32 w-full relative">
            <MapContainer center={[34.0901, -118.4065]} zoom={14} className="h-full w-full" zoomControl={false}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {markers.map((pos, i) => (
                <Marker key={i} position={pos} icon={pinIcon} />
              ))}
            </MapContainer>
            <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur rounded-lg px-2 py-1 flex items-center gap-1 text-[10px] shadow-sm">
              <Clock size={10} />
              <span>Earliest delivery: Today, 2:45 PM</span>
            </div>
          </div>
        </div>

        {/* Payment & Notes */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button onClick={() => alert('Payment method selector')} className="bg-white rounded-2xl p-4 shadow-sm text-left hover:shadow-md transition-shadow">
            <CreditCard size={16} className="text-gray-600 mb-2" />
            <p className="text-[10px] text-gray-500 mb-0.5">Payment</p>
            <p className="text-xs font-semibold">Apple Pay **** 9012</p>
          </button>
          <button onClick={() => alert('Notes editor')} className="bg-white rounded-2xl p-4 shadow-sm text-left hover:shadow-md transition-shadow">
            <FileText size={16} className="text-gray-600 mb-2" />
            <p className="text-[10px] text-gray-500 mb-0.5">Notes</p>
            <p className="text-xs font-semibold">Gate code: 4421</p>
          </button>
        </div>
      </div>

      {/* Confirm Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur border-t border-gray-100">
        <button
          onClick={() => navigate('/order-review')}
          className="w-full h-12 bg-black text-white rounded-full font-medium text-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
        >
          CONFIRM SELECTION <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
