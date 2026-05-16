import { useState } from "react";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  ScanLine,
  Download,
} from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import { useApp } from "@/context/AppContext";

export default function AdminAudit() {
  const { auditLogs } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filteredLogs = auditLogs
    .filter(
      (l) => !search || l.tagId.toLowerCase().includes(search.toLowerCase()),
    )
    .filter((l) => statusFilter === "all" || l.status === statusFilter)
    .slice((page - 1) * 10, page * 10);

  const stats = [
    { label: "Total Scans", value: "2,847", change: "+12%", color: "blue" },
    { label: "Verified Tags", value: "2,693", change: "94.5%", color: "green" },
    { label: "Flagged Issues", value: "14", change: "-2%", color: "red" },
  ];

  const statusConfig = {
    verified: {
      bg: "bg-green-100",
      text: "text-green-700",
      label: "Verified",
      icon: CheckCircle,
    },
    "in-transit": {
      bg: "bg-yellow-100",
      text: "text-yellow-700",
      label: "In Transit",
      icon: AlertTriangle,
    },
    scanning: {
      bg: "bg-gray-100",
      text: "text-gray-600",
      label: "Scanning",
      icon: ScanLine,
    },
  };

  return (
    <AdminLayout>
      <h2 className="text-xl font-bold mb-5">Audit Log</h2>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-500">{stat.label}</span>
              <span
                className={`text-[10px] font-semibold ${
                  stat.color === "green"
                    ? "text-green-600"
                    : stat.color === "red"
                      ? "text-red-600"
                      : "text-blue-600"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tag IDs..."
            className="w-full h-9 pl-9 pr-4 bg-white rounded-xl text-sm outline-none focus:ring-2 focus:ring-black/20 shadow-sm border border-gray-100"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-9 px-3 bg-white rounded-xl text-xs border border-gray-100 outline-none"
        >
          <option value="all">All Status</option>
          <option value="verified">Verified</option>
          <option value="in-transit">In Transit</option>
          <option value="scanning">Scanning</option>
        </select>
        <button className="h-9 px-3 bg-white rounded-xl border border-gray-100 flex items-center gap-1 text-xs hover:bg-gray-50">
          <Filter size={12} /> Filter
        </button>
        <button className="h-9 px-3 bg-black text-white rounded-xl flex items-center gap-1 text-xs hover:bg-gray-800">
          <Download size={12} /> Export
        </button>
      </div>

      {/* Audit Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-[10px] text-gray-400 uppercase tracking-wider border-b border-gray-100">
              <th className="text-left px-4 py-3 font-medium">Tag ID</th>
              <th className="text-left px-4 py-3 font-medium">Order</th>
              <th className="text-left px-4 py-3 font-medium">Rider</th>
              <th className="text-left px-4 py-3 font-medium">Timestamp</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => {
              const cfg = statusConfig[log.status];
              const Icon = cfg.icon;
              return (
                <tr
                  key={log.id}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Icon size={12} className="text-gray-600" />
                      </div>
                      <span className="text-xs font-semibold">{log.tagId}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs">{log.orderId}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <img
                        src={log.riderAvatar}
                        alt={log.rider}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <span className="text-xs">{log.rider}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600">
                    {log.timestamp}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit ${cfg.bg} ${cfg.text}`}
                    >
                      <Icon size={10} />
                      {cfg.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <p className="text-xs text-gray-500">
          Showing {filteredLogs.length} of {auditLogs.length} logs
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
          >
            <ChevronLeft size={14} />
          </button>
          {[1, 2, 3, 4, 5].map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                page === p ? "bg-black text-white" : "hover:bg-gray-100"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(page + 1)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
