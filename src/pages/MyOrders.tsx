import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  User,
  Home as HomeIcon,
  Package,
  MapPin,
  UserCircle,
  Star,
  Fuel,
} from "lucide-react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import { useApp } from "@/context/AppContext";

const truckIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-black.png",
  iconSize: [20, 32],
  iconAnchor: [10, 32],
  popupAnchor: [0, -32],
});

export default function MyOrders() {
  const navigate = useNavigate();
  const { orders } = useApp();
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { key: "all", label: "All Orders" },
    { key: "completed", label: "Completed" },
    { key: "in-progress", label: "In Progress" },
  ];

  const filteredOrders =
    activeTab === "all"
      ? orders
      : orders.filter((o) => {
          if (activeTab === "completed") return o.status === "completed";
          if (activeTab === "in-progress")
            return o.status === "active" || o.status === "in-progress";
          return true;
        });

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

      <div className="px-5 md:px-0">
        <h2 className="text-lg font-bold mb-0.5">Order History</h2>
        <p className="text-xs text-gray-500 mb-3">
          Review your past fueling sessions and deliveries
        </p>

        {/* Tabs */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                activeTab === tab.key
                  ? "bg-black text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Order Cards */}
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-4 shadow-sm h-full flex flex-col justify-between"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Fuel size={14} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold">{order.type}</p>
                    <p className="text-[10px] text-gray-500">{order.date}</p>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    order.status === "completed"
                      ? "bg-gray-100 text-gray-600"
                      : order.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.status === "completed"
                    ? "Completed"
                    : order.status === "active"
                      ? "Active"
                      : "In Progress"}
                </span>
              </div>

              {/* Active order with map */}
              {order.status === "active" && (
                <>
                  <div className="h-28 md:h-36 rounded-xl overflow-hidden mb-3 relative">
                    <MapContainer
                      center={[34.0901, -118.4065]}
                      zoom={13}
                      className="h-full w-full"
                      zoomControl={false}
                    >
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      <Marker
                        position={[34.0901, -118.4065]}
                        icon={truckIcon}
                      />
                    </MapContainer>
                    <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur rounded-lg px-2 py-1 text-[10px] shadow-sm">
                      Van #4821 is 1.2km away
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/track/${order.id}`)}
                    className="w-full h-9 border border-gray-200 rounded-full text-xs font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                  >
                    Track Live Progress
                  </button>
                </>
              )}

              {/* Completed order */}
              {order.status === "completed" && (
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <div className="text-center">
                      <p className="text-[9px] text-gray-400">Amount</p>
                      <p className="text-sm font-bold">{order.amount}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[9px] text-gray-400">Total</p>
                      <p className="text-sm font-bold">{order.total}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[9px] text-gray-400">Duration</p>
                      <p className="text-sm font-bold">{order.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          size={12}
                          className={
                            i <= (order.rating || 0)
                              ? "text-black fill-black"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button className="h-8 px-4 bg-black text-white rounded-full text-xs font-medium hover:bg-gray-800 transition-colors">
                        Rate Delivery
                      </button>
                      <button className="h-8 px-4 bg-gray-100 text-gray-700 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors">
                        Reorder
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Compact completed */}
              {order.status === "completed" && order.id === "GR-9818" && (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold">{order.type}</p>
                    <p className="text-[10px] text-gray-500">{order.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="text-sm font-bold">{order.total}</p>
                      <p className="text-[10px] text-gray-500">
                        {order.amount}
                      </p>
                    </div>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4].map((i) => (
                        <Star
                          key={i}
                          size={12}
                          className="text-black fill-black"
                        />
                      ))}
                      <Star size={12} className="text-gray-300" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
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
          <button className="flex flex-col items-center gap-0.5 px-4 py-1.5 bg-white/20 rounded-full">
            <Package size={18} className="text-white" />
            <span className="text-[9px] text-white font-medium">Orders</span>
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
