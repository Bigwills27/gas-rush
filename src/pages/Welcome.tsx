import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ChevronRight,
  HelpCircle,
  ShieldCheck,
  Zap,
  Bike,
} from "lucide-react";
import type { UserType } from "@/types";

export default function Welcome() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserType | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [showRoleModal, setShowRoleModal] = useState(true);

  const roles: { type: UserType; label: string; desc: string }[] = [
    {
      type: "individual",
      label: "Individual",
      desc: "Order fuel & gas cylinders",
    },
    { type: "rider", label: "Rider", desc: "Manage deliveries" },
    { type: "admin", label: "Admin", desc: "Dashboard & operations" },
  ];

  const handleLogin = () => {
    const errs: string[] = [];
    if (!selectedRole) errs.push("Please select an account type");
    if (!email.trim()) errs.push("Email is required");
    if (!password.trim()) errs.push("Password is required");
    if (errs.length > 0) {
      setErrors(errs);
      return;
    }
    if (!selectedRole) return;

    login(selectedRole);
    if (selectedRole === "individual") navigate("/home");
    else if (selectedRole === "rider") navigate("/rider/jobs");
    else if (selectedRole === "admin") navigate("/admin");
  };

  const handleRoleSelect = (role: UserType) => {
    setSelectedRole(role);
    setErrors([]);
    setShowRoleModal(false);
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col relative overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 pt-4 md:px-8">
        <h1 className="text-xl font-bold tracking-tight">GasRush</h1>
        <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
          Need help? <HelpCircle size={14} />
        </button>
      </div>

      {/* Main content - 2 columns */}
      <div className="flex flex-1">
        {/* Image Section - Left (hidden on mobile) */}
        <div className="hidden md:flex md:w-1/2 p-3 items-stretch">
          <div className="relative w-full bg-gradient-to-b from-gray-200 to-gray-300 rounded-3xl overflow-hidden shadow-lg">
            <img
              src="/images/truck.png"
              alt="Fuel delivery"
              className="w-full h-full object-cover opacity-90"
            />
          </div>
        </div>

        {/* Form Section - Right / Center on mobile */}
        <div className="w-full md:w-1/2 flex items-center justify-center px-6 md:px-8">
          <div className="w-full max-w-md">
            {/* Account Type Selection */}
            {showRoleModal ? (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gray-500 mb-3">
                  Welcome to GasRush
                </p>
                <h2 className="text-3xl font-bold mb-2">Select account type</h2>
                <p className="text-sm text-gray-500 mb-6">
                  Choose the profile you want to sign in with.
                </p>
                <div className="flex flex-col gap-2">
                  {roles.map((role) => (
                    <button
                      key={role.type}
                      onClick={() => handleRoleSelect(role.type)}
                      className={`flex flex-col items-start gap-1 p-4 rounded-2xl border-2 transition-all ${
                        selectedRole === role.type
                          ? "border-black bg-black text-white"
                          : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {role.type === "individual" && <Zap size={16} />}
                        {role.type === "rider" && <Bike size={16} />}
                        {role.type === "admin" && <ShieldCheck size={16} />}
                        <span className="text-sm font-semibold">
                          {role.label}
                        </span>
                      </div>
                      <span
                        className={`text-xs ${selectedRole === role.type ? "text-gray-300" : "text-gray-500"}`}
                      >
                        {role.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Sign In Form */
              <div>
                <button
                  onClick={() => {
                    setShowRoleModal(true);
                    setEmail("");
                    setPassword("");
                    setErrors([]);
                  }}
                  className="flex items-center justify-center mb-2 w-8 h-8 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <ChevronRight size={16} className="rotate-180" />
                </button>
                <div className="flex items-center gap-2 mb-6">
                  <div>
                    <h2 className="text-3xl font-bold">Sign In</h2>
                    <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700 mt-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-black" />
                      {
                        roles.find((role) => role.type === selectedRole)?.label
                      }{" "}
                      account
                    </span>
                  </div>
                </div>

                {/* Form */}
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1 block">
                      Email or Phone
                    </label>
                    <div className="relative">
                      <Mail
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full h-11 pl-10 pr-4 bg-[#f0f0f0] rounded-xl text-sm outline-none focus:ring-2 focus:ring-black/20"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-medium text-gray-700">
                        Password
                      </label>
                      <button className="text-xs text-gray-500 hover:text-black">
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="********"
                        className="w-full h-11 pl-10 pr-10 bg-[#f0f0f0] rounded-xl text-sm outline-none focus:ring-2 focus:ring-black/20"
                      />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}
                      </button>
                    </div>
                  </div>

                  {errors.length > 0 && (
                    <div className="text-xs text-red-500 space-y-1">
                      {errors.map((e, i) => (
                        <p key={i}>{e}</p>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={handleLogin}
                    className="w-full h-12 bg-black text-white rounded-full font-medium text-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                  >
                    Get Started <ChevronRight size={16} />
                  </button>

                  <div className="flex items-center gap-3 my-4">
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-xs text-gray-400">
                      or continue with
                    </span>
                    <div className="flex-1 h-px bg-gray-200" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button className="h-11 border border-gray-200 rounded-xl flex items-center justify-center gap-2 text-sm font-medium hover:bg-gray-50 transition-colors">
                      <svg width="16" height="16" viewBox="0 0 16 16">
                        <path
                          fill="#4285F4"
                          d="M15.68 8.18c0-.57-.05-1.12-.14-1.65H8v3.12h4.3a3.7 3.7 0 01-1.6 2.43v2.02h2.6c1.52-1.4 2.38-3.46 2.38-5.92z"
                        />
                        <path
                          fill="#34A853"
                          d="M8 16c2.16 0 3.97-.72 5.3-1.94l-2.6-2.02c-.72.48-1.64.76-2.7.76-2.08 0-3.84-1.4-4.47-3.29H.87v2.09A8 8 0 008 16z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M3.53 9.51a4.8 4.8 0 010-3.02V4.4H.87a8 8 0 000 7.2l2.66-2.09z"
                        />
                        <path
                          fill="#EA4335"
                          d="M8 3.18c1.17 0 2.22.4 3.04 1.19l2.28-2.28A7.96 7.96 0 008 0 8 8 0 00.87 4.4l2.66 2.09C4.16 4.6 5.92 3.18 8 3.18z"
                        />
                      </svg>
                      Google
                    </button>
                    <button className="h-11 border border-gray-200 rounded-xl flex items-center justify-center gap-2 text-sm font-medium hover:bg-gray-50 transition-colors">
                      <svg width="16" height="16" viewBox="0 0 16 16">
                        <path
                          fill="#000"
                          d="M10.7 0c.15 1.56-.42 3.1-1.38 4.22C7.9 5.66 6.2 6.24 4.38 6.04c-.18-1.54.44-3.12 1.4-4.22C6.94.6 8.62 0 10.7 0zM13.8 12.86c-.68.98-1.42 1.94-2.56 1.96-1.12.02-1.48-.66-2.76-.66-1.3 0-1.7.64-2.78.68-1.12.04-1.96-1.1-2.66-2.1C1.38 10.36.62 6.98 2.1 4.76c.72-1.08 2.02-1.76 3.42-1.78 1.06-.02 2.08.72 2.74.72.64 0 1.84-.88 3.1-.76.54.02 2.04.22 3 1.62-.08.04-1.78 1.04-1.76 3.12.02 2.48 2.18 3.3 2.2 3.32-.02.08-.34 1.16-1 2.28z"
                        />
                      </svg>
                      Apple
                    </button>
                  </div>

                  <p className="text-xs text-center text-gray-500 mt-4">
                    New to the rush?{" "}
                    <button className="text-black font-semibold underline">
                      Create an account
                    </button>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
