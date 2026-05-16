import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  User,
  Home as HomeIcon,
  Package,
  MapPin,
  UserCircle,
  ChevronRight,
  User as UserIcon,
  Users,
  Home,
  Building,
  CreditCard,
  LogOut,
  Pencil,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function Profile() {
  const navigate = useNavigate();
  const { logout, currentUser } = useApp();
  const [plan, setPlan] = useState<"single" | "family">("single");
  const [notifications, setNotifications] = useState(true);
  const isRider = currentUser?.type === "rider";
  const trackRoute = isRider ? "/rider/job/GR-9755" : "/track/GR-9819";
  const homeRoute = isRider ? "/rider/jobs" : "/home";
  const ordersRoute = isRider ? "/rider/jobs" : "/orders";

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
        {/* Avatar */}
        <div className="flex flex-col items-center mb-5">
          <div className="relative mb-2">
            <img
              src={currentUser?.avatar || "/images/avatar-user.png"}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover"
            />
            <button className="absolute bottom-0 right-0 w-5 h-5 bg-black rounded-full flex items-center justify-center">
              <Pencil size={10} className="text-white" />
            </button>
          </div>
          <h2 className="text-base font-bold">
            {currentUser?.name || "Alex Thompson"}
          </h2>
          <p className="text-xs text-gray-500">Premium Member since 2023</p>
        </div>

        {/* Household Profile */}
        <div className="mb-4">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold mb-2">
            HOUSEHOLD PROFILE
          </p>
          <div className="space-y-2">
            <button
              onClick={() => setPlan("single")}
              className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-colors ${
                plan === "single"
                  ? "bg-black text-white"
                  : "bg-white text-gray-700 shadow-sm"
              }`}
            >
              <UserIcon size={18} />
              <div className="flex-1 text-left">
                <p className="text-xs font-semibold">Single User</p>
                <p
                  className={`text-[10px] ${plan === "single" ? "text-gray-300" : "text-gray-500"}`}
                >
                  Individual account for one vehicle
                </p>
              </div>
              <div
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  plan === "single" ? "border-white" : "border-gray-300"
                }`}
              >
                {plan === "single" && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
            </button>
            <button
              onClick={() => setPlan("family")}
              className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-colors ${
                plan === "family"
                  ? "bg-black text-white"
                  : "bg-white text-gray-700 shadow-sm"
              }`}
            >
              <Users size={18} />
              <div className="flex-1 text-left">
                <p className="text-xs font-semibold">Family Plan</p>
                <p
                  className={`text-[10px] ${plan === "family" ? "text-gray-300" : "text-gray-500"}`}
                >
                  Manage up to 4 household vehicles
                </p>
              </div>
              <div
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  plan === "family" ? "border-white" : "border-gray-300"
                }`}
              >
                {plan === "family" && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Saved Addresses */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">
              SAVED ADDRESSES
            </p>
            <button className="text-xs font-semibold flex items-center gap-0.5 hover:text-gray-600">
              + Add New
            </button>
          </div>
          <div className="space-y-2">
            {[
              {
                icon: Home,
                name: "Home",
                address: "1248 North Maple Ave, Los Angeles, CA",
              },
              {
                icon: Building,
                name: "Office",
                address: "88 Tech Plaza, Santa Monica, CA",
              },
            ].map((addr) => (
              <button
                key={addr.name}
                className="w-full flex items-center gap-3 p-3 bg-white rounded-2xl shadow-sm text-left hover:shadow-md transition-shadow"
              >
                <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <addr.icon size={16} className="text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold">{addr.name}</p>
                  <p className="text-[10px] text-gray-500 truncate">
                    {addr.address}
                  </p>
                </div>
                <ChevronRight
                  size={14}
                  className="text-gray-400 flex-shrink-0"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Account Settings */}
        <div className="mb-4">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold mb-2">
            ACCOUNT SETTINGS
          </p>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 transition-colors border-b border-gray-50">
              <CreditCard size={16} className="text-gray-600" />
              <span className="flex-1 text-xs font-medium">
                Payment Methods
              </span>
              <span className="text-[10px] text-gray-500">Visa **** 4242</span>
            </button>
            <div className="flex items-center gap-3 p-3 border-b border-gray-50">
              <Bell size={16} className="text-gray-600" />
              <span className="flex-1 text-xs font-medium">
                Push Notifications
              </span>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`w-10 h-6 rounded-full transition-colors relative ${
                  notifications ? "bg-black" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${
                    notifications ? "translate-x-5" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 transition-colors text-red-600"
            >
              <LogOut size={16} />
              <span className="text-xs font-medium">Log Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-black rounded-full px-2 py-2 flex items-center gap-1 shadow-lg">
          <button
            onClick={() => navigate(homeRoute)}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <HomeIcon size={18} className="text-gray-400" />
            <span className="text-[9px] text-gray-400">Home</span>
          </button>
          <button
            onClick={() => navigate(ordersRoute)}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <Package size={18} className="text-gray-400" />
            <span className="text-[9px] text-gray-400">Orders</span>
          </button>
          <button
            onClick={() => navigate(trackRoute)}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 hover:bg-white/10 rounded-full transition-colors"
          >
            <MapPin size={18} className="text-gray-400" />
            <span className="text-[9px] text-gray-400">Track</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 px-4 py-1.5 bg-white/20 rounded-full">
            <UserCircle size={18} className="text-white" />
            <span className="text-[9px] text-white font-medium">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
