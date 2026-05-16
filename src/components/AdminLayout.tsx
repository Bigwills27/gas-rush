import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Tag,
  Truck,
  FileText,
  LogOut,
  PanelRight,
  Bell,
  PanelLeft,
  ChevronRight,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useState } from "react";
import type { ReactNode } from "react";

const navItems = [
  { path: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { path: "/admin/orders", label: "Live Orders", icon: ClipboardList },
  { path: "/admin/pricing", label: "Inventory", icon: Tag },
  { path: "/admin/fleet", label: "Fleet Manager", icon: Truck },
  { path: "/admin/audit", label: "Inventory", icon: FileText },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useApp();
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex">
      {/* Sidebar */}
      <div
        className={`bg-white border-r border-gray-200 flex flex-col fixed h-full transition-all duration-300 ${
          isMinimized ? "w-20" : "w-64"
        }`}
      >
        {/* Logo */}
        <div
          className={`p-5 flex items-center gap-2 ${isMinimized ? "justify-center" : ""}`}
        >
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          {!isMinimized && <span className="font-bold text-sm">GasRush</span>}
        </div>

        {/* Toggle Button */}
        <div className="px-3 mb-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="w-auto ml-auto flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 transition-colors"
            title={isMinimized ? "Expand sidebar" : "Minimize sidebar"}
          >
            {isMinimized ? <PanelRight size={18} /> : <PanelLeft size={18} />}
          </button>
        </div>

        {/* Search */}
        {!isMinimized && (
          <div className="px-4 mb-4">
            <input
              type="text"
              placeholder="Search data..."
              className="w-full h-9 px-3 bg-gray-100 rounded-lg text-xs outline-none focus:ring-2 focus:ring-black/20"
            />
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 px-3 space-y-1">
          {!isMinimized && (
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold px-3 mb-2">
              Menu
            </p>
          )}
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  isMinimized ? "justify-center" : ""
                } ${
                  isActive
                    ? "bg-black text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                title={isMinimized ? item.label : undefined}
              >
                <item.icon size={16} />
                {!isMinimized && item.label}
                {!isMinimized && isActive && (
                  <ChevronRight size={12} className="ml-auto" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-gray-100">
          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-red-600 hover:bg-red-50 transition-colors ${
              isMinimized ? "justify-center" : ""
            }`}
            title={isMinimized ? "Log Out" : undefined}
          >
            <LogOut size={16} />
            {!isMinimized && "Log Out"}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div
        className={`flex-1 transition-all duration-300 ${isMinimized ? "ml-20" : "ml-64"}`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
          <h1 className="text-lg font-bold">GasRush</h1>
          <div className="flex items-center gap-4">
            <button className="relative">
              <Bell size={18} className="text-gray-600" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button className="flex items-center gap-2">
              <img
                src="/images/avatar-admin.png"
                alt="Admin"
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-xs font-medium">Marcus Chen</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
