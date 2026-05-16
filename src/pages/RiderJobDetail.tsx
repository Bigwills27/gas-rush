import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Bell, User, Phone, MessageSquare, MapPin, Weight, Clock, AlertTriangle, ChevronRight } from 'lucide-react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import { useApp } from '@/context/AppContext';

const pinIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-black.png',
  iconSize: [25, 38], iconAnchor: [12, 38], popupAnchor: [0, -38]
});

export default function RiderJobDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { jobs } = useApp();
  const job = jobs.find(j => j.id === id) || jobs[0];

  return (
    <div className="min-h-screen bg-[#f3f4f6] pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/rider/jobs')} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold tracking-tight">GasRush</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative">
            <Bell size={20} className="text-gray-700" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-black rounded-full" />
          </button>
          <button>
            <User size={20} className="text-gray-700" />
          </button>
        </div>
      </div>

      <div className="px-5">
        {/* Customer Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <img src={job.customerAvatar} alt={job.customerName} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <p className="text-sm font-bold">{job.customerName}</p>
                <div className="flex items-center gap-1 text-[10px] text-gray-500">
                  <span>Rating {job.customerRating}</span>
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="black"><path d="M4 0l1 2.5L8 3l-2 2L6.5 8 4 6.5 1.5 8 2 5 0 3l2.5-.5L4 0z"/></svg>
                  <span>• {job.customerOrders} Orders</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Phone size={16} className="text-gray-700" />
              </button>
              <button className="w-9 h-9 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors">
                <MessageSquare size={16} className="text-white" />
              </button>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-3 mb-2">
            <div className="flex items-start gap-2">
              <MapPin size={14} className="text-gray-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold">{job.location}</p>
                <p className="text-[10px] text-gray-500">{job.pickupAddress}</p>
                <p className="text-[10px] text-gray-500 mt-1">Gate Code: <span className="font-semibold">{job.gateCode}</span></p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-600 px-1">
            <div className="flex items-center gap-1">
              <Clock size={12} className="text-gray-500" />
              <span>Pickup Window: {job.pickupWindow}</span>
            </div>
            <span className="bg-green-100 text-green-700 text-[10px] font-semibold px-2 py-0.5 rounded-full">{job.priority}</span>
          </div>
        </div>

        {/* Route Map */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-3 h-48">
          <MapContainer center={job.coordinates} zoom={14} className="h-full w-full" zoomControl={false}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={job.coordinates} icon={pinIcon} />
          </MapContainer>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs font-semibold">Order Details</p>
              <p className="text-[10px] text-gray-500">ID: {job.orderId}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-500">Distance</p>
              <p className="text-xs font-bold">{job.distance}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
              <Weight size={14} className="text-gray-600" />
            </div>
            <span className="text-sm font-semibold">{job.weight} of Premium Gasoline</span>
          </div>
          <div className="bg-yellow-50 rounded-xl p-3">
            <div className="flex items-start gap-2">
              <AlertTriangle size={14} className="text-yellow-600 mt-0.5 flex-shrink-0" />
              <p className="text-[10px] text-gray-600 leading-relaxed">{job.instructions}</p>
            </div>
          </div>
        </div>

        {/* Earnings Breakdown */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
          <p className="text-xs font-semibold mb-3">Earnings Breakdown</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Delivery Fee</span>
              <span className="text-xs font-semibold">${job.earnings}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Service Fee</span>
              <span className="text-xs font-semibold">${job.serviceFee}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Customer Tip</span>
              <span className="text-xs font-semibold">${job.tip}</span>
            </div>
            <div className="border-t pt-2 flex items-center justify-between">
              <span className="text-xs font-bold">Total Earnings</span>
              <span className="text-lg font-bold">${job.total}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Accept Job Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur border-t border-gray-100">
        <button
          onClick={() => navigate('/rider/log-tag')}
          className="w-full h-12 bg-black text-white rounded-full font-medium text-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
        >
          Accept Job <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
