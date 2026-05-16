import { useNavigate, useParams } from "react-router-dom";
import {
  ChevronLeft,
  Bell,
  User,
  CheckCircle,
  Circle,
  Truck,
  Phone,
  MessageSquare,
  Zap,
  Home as HomeIcon,
  Package,
  MapPin,
  UserCircle,
} from "lucide-react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";

const truckIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-black.png",
  iconSize: [25, 38],
  iconAnchor: [12, 38],
  popupAnchor: [0, -38],
});

export default function LiveTracking() {
  const navigate = useNavigate();
  const { orderId } = useParams();

  const timeline = [
    { step: "Order Placed", time: "12:10 PM", detail: "Verified", done: true },
    { step: "Rider Assigned", time: "12:15 PM", detail: "Alex J.", done: true },
    {
      step: "Picked Up",
      time: "In Transit",
      detail: "2.4 miles away",
      done: true,
      active: true,
    },
    { step: "Delivered", time: "Estimated", detail: "12:45 PM", done: false },
  ];

  return (
    <div className="min-h-screen bg-[#f3f4f6] relative md:mx-auto md:px-6">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-5 pt-4 md:static md:px-0 md:mb-4">
        <div className="flex items-center gap-2 bg-white/80 backdrop-blur rounded-full px-3 py-1.5 shadow-sm">
          <button
            onClick={() => navigate(-1)}
            className="p-0.5 hover:bg-gray-200 rounded-full transition-colors"
          >
            <ChevronLeft size={18} className="text-gray-700" />
          </button>
          <span className="text-xs font-semibold">Order {orderId}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow-sm">
            <Bell size={16} className="text-gray-700" />
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="w-8 h-8 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow-sm"
          >
            <User size={16} className="text-gray-700" />
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        {/* Map */}
        <div className="group h-[45vh] w-full relative overflow-hidden lg:h-[78vh] lg:rounded-[2rem] lg:bg-white lg:p-3 lg:shadow-xl lg:transition-transform lg:duration-300 lg:hover:-translate-y-1">
          <div className="h-full w-full overflow-hidden lg:rounded-[1.6rem]">
            <MapContainer
              center={[34.0901, -118.4065]}
              zoom={14}
              className="h-full w-full"
              zoomControl={false}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[34.0901, -118.4065]} icon={truckIcon} />
            </MapContainer>
          </div>
        </div>

        {/* Tracking Panel */}
        <div className="bg-white rounded-t-3xl -mt-6 relative z-10 shadow-lg px-5 pt-5 pb-4 lg:mt-0 lg:rounded-[2rem] lg:shadow-xl lg:sticky lg:top-6">
          <div className="w-8 h-1 bg-gray-200 rounded-full mx-auto mb-4 lg:hidden" />

          <div className="mb-4">
            <p className="text-xs font-semibold text-gray-500 mb-0.5">
              Heading to you
            </p>
            <p className="text-sm font-bold mb-0.5">
              Estimated delivery: 12:45 PM
            </p>
          </div>

          {/* Timeline */}
          <div className="space-y-0 mb-4">
            {timeline.map((item, i) => (
              <div key={item.step} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      item.done ? "bg-black" : "bg-gray-200"
                    }`}
                  >
                    {item.done ? (
                      item.active ? (
                        <Truck size={12} className="text-white" />
                      ) : (
                        <CheckCircle size={12} className="text-white" />
                      )
                    ) : (
                      <Circle size={12} className="text-gray-400" />
                    )}
                  </div>
                  {i < timeline.length - 1 && (
                    <div
                      className={`w-0.5 h-8 ${item.done ? "bg-black" : "bg-gray-200"}`}
                    />
                  )}
                </div>
                <div className="pb-4">
                  <p
                    className={`text-xs font-semibold ${item.done ? "text-black" : "text-gray-400"}`}
                  >
                    {item.step}
                  </p>
                  <p
                    className={`text-[10px] ${item.active ? "font-bold text-black" : "text-gray-500"}`}
                  >
                    {item.detail}
                  </p>
                  {item.time && item.time !== "In Transit" && (
                    <p className="text-[10px] text-gray-400">{item.time}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Rider Info */}
          <div className="bg-gray-50 rounded-2xl p-3 flex items-center gap-3 mb-4">
            <img
              src="/images/avatar-rider.png"
              alt="Rider"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold">Alex Johnson</p>
              <div className="flex items-center gap-1 text-[10px] text-gray-500">
                <span>4.9</span>
                <svg width="8" height="8" viewBox="0 0 8 8" fill="black">
                  <path d="M4 0l1 2.5L8 3l-2 2L6.5 8 4 6.5 1.5 8 2 5 0 3l2.5-.5L4 0z" />
                </svg>
                <span>White Van</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
                <Phone size={14} className="text-gray-700" />
              </button>
              <button className="w-8 h-8 bg-black rounded-full flex items-center justify-center shadow-sm hover:bg-gray-800 transition-colors">
                <MessageSquare size={14} className="text-white" />
              </button>
            </div>
          </div>

          {/* Priority Banner */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={14} className="text-black" />
              <p className="text-xs font-semibold">Priority Refill Active</p>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed">
              Your vehicle is located in Sector 7G. Alex is taking the most
              efficient route to avoid peak hour traffic.
            </p>
          </div>

          <button
            onClick={() => navigate("/track/GR-9819")}
            className="w-full h-10 bg-black text-white rounded-full text-xs font-medium hover:bg-gray-800 transition-colors"
          >
            View Live Map
          </button>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-black rounded-full px-2 py-2 flex items-center gap-1 shadow-lg">
          <button
            onClick={() => navigate("/home")}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <HomeIcon size={18} className="text-gray-400" />
            <span className="text-[9px] text-gray-400">Home</span>
          </button>
          <button
            onClick={() => navigate("/orders")}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <Package size={18} className="text-gray-400" />
            <span className="text-[9px] text-gray-400">Orders</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 px-4 py-1.5 bg-white/20 rounded-full">
            <MapPin size={18} className="text-white" />
            <span className="text-[9px] text-white font-medium">Track</span>
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <UserCircle size={18} className="text-gray-400" />
            <span className="text-[9px] text-gray-400">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
