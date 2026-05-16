import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  User,
  Home,
  Package,
  MapPin,
  UserCircle,
  Search,
  Truck,
  Clock,
  Weight,
  ChevronRight,
} from "lucide-react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import { useApp } from "@/context/AppContext";

const pinIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-black.png",
  iconSize: [20, 32],
  iconAnchor: [10, 32],
  popupAnchor: [0, -32],
});

export default function RiderJobs() {
  const navigate = useNavigate();
  const { jobs } = useApp();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "active">("all");

  const activeJobs = 12;
  const earnings = 142.5;

  return (
    <div className="min-h-screen bg-[#f3f4f6] pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <h1 className="text-xl font-bold tracking-tight">GasRush</h1>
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
        {/* Shift Status */}
        <div className="bg-black rounded-2xl p-4 mb-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-0.5">
                Active Shift
              </p>
              <p className="text-lg font-bold mb-2">Current Route: Downtown</p>
              <div className="flex gap-4">
                <div>
                  <p className="text-[10px] text-gray-400">Jobs Remaining</p>
                  <p className="text-sm font-bold">{activeJobs} Orders</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">Est. Earnings</p>
                  <p className="text-sm font-bold">${earnings.toFixed(2)}</p>
                </div>
              </div>
            </div>
            <div className="w-16 h-16 flex items-center justify-center">
              <Truck size={40} className="text-white/30" />
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search orders by ID or area..."
            className="w-full h-10 pl-10 pr-4 bg-white rounded-xl text-sm outline-none focus:ring-2 focus:ring-black/20 shadow-sm"
          />
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs
            .filter(
              (j) =>
                (activeTab === "all" || j.status === "in-progress") &&
                (!search ||
                j.location.toLowerCase().includes(search.toLowerCase()) ||
                j.id.toLowerCase().includes(search.toLowerCase())),
            )
            .map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col"
              >
                <div className="p-4 flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-[9px] text-gray-400 uppercase tracking-wider">
                        ORDER {job.orderId}
                      </p>
                      <p className="text-sm font-bold">{job.location}</p>
                    </div>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        job.status === "new"
                          ? "bg-green-100 text-green-700"
                          : job.status === "in-progress"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {job.status === "new"
                        ? "New"
                        : job.status === "in-progress"
                          ? "In Progress"
                          : "Pending"}
                    </span>
                  </div>

                  {/* Map Preview */}
                  {job.status === "new" && (
                    <div className="h-24 rounded-xl overflow-hidden mb-2 relative">
                      <MapContainer
                        center={job.coordinates}
                        zoom={14}
                        className="h-full w-full"
                        zoomControl={false}
                      >
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        <Marker position={job.coordinates} icon={pinIcon} />
                      </MapContainer>
                      <div className="absolute bottom-1.5 left-1.5 flex gap-1">
                        <span className="bg-white/90 backdrop-blur px-1.5 py-0.5 rounded text-[9px] font-semibold flex items-center gap-0.5">
                          <MapPin size={8} /> {job.distance}
                        </span>
                        <span className="bg-white/90 backdrop-blur px-1.5 py-0.5 rounded text-[9px] font-semibold flex items-center gap-0.5">
                          <Weight size={8} /> {job.weight}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Info Grid */}
                  {job.status === "in-progress" && (
                    <div className="grid grid-cols-4 gap-2 mb-3">
                      {[
                        { icon: Clock, label: job.eta, value: "09:45" },
                        { icon: MapPin, label: job.distance, value: "3.5 km" },
                        { icon: Weight, label: job.weight, value: "45 kg" },
                        {
                          icon: Package,
                          label: `Earnings`,
                          value: `$${job.earnings}`,
                        },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="bg-gray-50 rounded-lg p-1.5 text-center"
                        >
                          <item.icon
                            size={12}
                            className="text-gray-500 mx-auto mb-0.5"
                          />
                          <p className="text-[9px] text-gray-400">
                            {item.label}
                          </p>
                          <p className="text-[10px] font-bold">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Customer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={job.customerAvatar}
                        alt={job.customerName}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <span className="text-xs font-medium">
                        {job.customerName}
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-500">
                      {job.eta} ETA
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => navigate(`/rider/job/${job.id}`)}
                  className="w-full h-10 bg-black text-white text-xs font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-1"
                >
                  View Details <ChevronRight size={12} />
                </button>
              </div>
            ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-black rounded-full px-2 py-2 flex items-center gap-1 shadow-lg">
          <button
            onClick={() => setActiveTab("all")}
            className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-full transition-colors ${
              activeTab === "all" ? "bg-white/20" : "hover:bg-white/10"
            }`}
          >
            <Home size={18} className={activeTab === "all" ? "text-white" : "text-gray-400"} />
            <span className={`text-[9px] ${activeTab === "all" ? "text-white font-medium" : "text-gray-400"}`}>Orders</span>
          </button>
          <button
            onClick={() => setActiveTab("active")}
            className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-full transition-colors ${
              activeTab === "active" ? "bg-white/20" : "hover:bg-white/10"
            }`}
          >
            <MapPin size={18} className={activeTab === "active" ? "text-white" : "text-gray-400"} />
            <span className={`text-[9px] ${activeTab === "active" ? "text-white font-medium" : "text-gray-400"}`}>Active</span>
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
