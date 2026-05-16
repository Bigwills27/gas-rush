import { useNavigate } from "react-router-dom";
import {
  Bell,
  User,
  ChevronRight,
  Home as HomeIcon,
  Package,
  MapPin,
  UserCircle,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function HomePage() {
  const navigate = useNavigate();
  const { products } = useApp();

  const cylinders = [
    {
      ...products[0],
      specs: [
        { label: "Weight", value: "3.0 kg" },
        { label: "Rating", value: "4.8/5" },
        { label: "Stock", value: "High" },
      ],
    },
    {
      ...products[1],
      specs: [
        { label: "Weight", value: "5.0 kg" },
        { label: "Rating", value: "4.9/5" },
        { label: "Stock", value: "High" },
      ],
    },
    {
      ...products[2],
      specs: [
        { label: "Weight", value: "12.5 kg" },
        { label: "Rating", value: "5.0/5" },
        { label: "Stock", value: "Normal" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f3f4f6] pb-24 md:mx-auto md:px-6">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2 md:px-0">
        <h1 className="text-xl font-bold tracking-tight">GasRush</h1>
        <div className="flex items-center gap-3">
          <button className="relative">
            <Bell size={20} className="text-gray-700" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-black rounded-full" />
          </button>
          <button onClick={() => navigate("/profile")}>
            <User size={20} className="text-gray-700" />
          </button>
        </div>
      </div>

      {/* Active Order */}
      <div className="px-5 mb-5 md:px-0">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-bold">Active Order</h2>
          <button
            onClick={() => navigate("/track/GR-9819")}
            className="text-xs font-medium text-gray-500 hover:text-black flex items-center gap-0.5"
          >
            Track Live <ChevronRight size={12} />
          </button>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm md:flex md:flex-row">
          <div className="w-full md:w-[42%] bg-gray-100">
            <img
              src="/images/truck.png"
              alt="Delivery truck"
              className="w-full h-full object-cover min-h-[160px]"
            />
          </div>
          <div className="flex-1 p-3 flex flex-col justify-center md:p-5">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Zap size={12} className="text-gray-500" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Fast Delivery Active
              </span>
            </div>
            <p className="text-base font-bold mb-3">12.5kg Refill</p>
            <div className="grid grid-cols-2 gap-2 mb-3 md:grid-cols-2">
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-[10px] text-gray-500 mb-0.5">ETA</p>
                <p className="text-sm font-bold">14 Mins</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-[10px] text-gray-500 mb-0.5">Status</p>
                <p className="text-sm font-bold">En Route</p>
              </div>
            </div>
            <button
              onClick={() => navigate("/track/GR-9819")}
              className="w-full h-9 bg-black text-white text-xs font-medium rounded-full hover:bg-gray-800 transition-colors flex items-center justify-center gap-1"
            >
              View Live Map <ChevronRight size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Order */}
      <div className="px-5 mb-5 md:px-0">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold">Quick Order</h2>
          <button className="text-xs font-medium text-gray-500 hover:text-black flex items-center gap-0.5">
            See All Sizes <ChevronRight size={12} />
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide md:mx-0 md:px-0 md:grid md:grid-cols-2 xl:grid-cols-3 md:overflow-visible">
          {cylinders.map((cyl) => (
            <button
              key={cyl.id}
              onClick={() => navigate("/order-setup")}
              className="min-w-[140px] bg-white rounded-2xl p-3 shadow-sm flex flex-col text-left hover:shadow-md transition-shadow md:min-w-0"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm font-bold">{cyl.name}</p>
                  <p className="text-[10px] text-gray-500">{cyl.description}</p>
                </div>
                <p className="text-sm font-bold">{cyl.price}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-2 mb-2 flex items-center justify-center h-20">
                <img
                  src={cyl.image}
                  alt={cyl.name}
                  className="h-16 object-contain"
                />
              </div>
              <div className="flex gap-2">
                {cyl.specs.map((spec) => (
                  <div key={spec.label} className="flex-1 text-center">
                    <p className="text-[9px] text-gray-400">{spec.label}</p>
                    <p className="text-[10px] font-bold">{spec.value}</p>
                  </div>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Premium Banner */}
      <div className="px-5 mb-6 md:px-0">
        <div className="bg-black rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-white font-bold text-sm mb-0.5">
              Unlock Premium Delivery
            </p>
            <p className="text-gray-400 text-xs">
              Get priority refills and free scheduled maintenance checks.
            </p>
          </div>
          <button className="bg-white text-black text-xs font-semibold px-4 py-2 rounded-full whitespace-nowrap hover:bg-gray-100 transition-colors">
            Join GasRush+
          </button>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:bottom-6">
        <div className="bg-black rounded-full px-2 py-2 flex items-center gap-1 shadow-lg">
          <button className="flex flex-col items-center gap-0.5 px-4 py-1.5 bg-white/20 rounded-full">
            <HomeIcon size={18} className="text-white" />
            <span className="text-[9px] text-white font-medium">Home</span>
          </button>
          <button
            onClick={() => navigate("/orders")}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <Package size={18} className="text-gray-400" />
            <span className="text-[9px] text-gray-400">Orders</span>
          </button>
          <button
            onClick={() => navigate("/track/GR-9819")}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <MapPin size={18} className="text-gray-400" />
            <span className="text-[9px] text-gray-400">Track</span>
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
