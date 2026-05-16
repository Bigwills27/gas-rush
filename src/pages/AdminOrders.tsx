import { useState } from "react";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Clock,
  Fuel,
} from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import { useApp } from "@/context/AppContext";

export default function AdminOrders() {
  const { orders } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const statusOptions = [
    { key: "all", label: "All Status" },
    { key: "active", label: "In Transit" },
    { key: "completed", label: "Completed" },
    { key: "pending", label: "Pending" },
  ];

  const filteredOrders = orders
    .filter(
      (o) =>
        !search ||
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.type.toLowerCase().includes(search.toLowerCase()),
    )
    .filter((o) => statusFilter === "all" || o.status === statusFilter)
    .slice((page - 1) * 10, page * 10);

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold">Live Orders</h2>
        <div className="flex items-center gap-3">
          <button className="h-9 px-4 bg-black text-white rounded-full text-xs font-medium hover:bg-gray-800 transition-colors">
            + New Order
          </button>
        </div>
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
            placeholder="Search orders..."
            className="w-full h-9 pl-9 pr-4 bg-white rounded-xl text-sm outline-none focus:ring-2 focus:ring-black/20 shadow-sm border border-gray-100"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-9 px-3 bg-white rounded-xl text-xs border border-gray-100 outline-none"
        >
          {statusOptions.map((opt) => (
            <option key={opt.key} value={opt.key}>
              {opt.label}
            </option>
          ))}
        </select>
        <button className="h-9 px-3 bg-white rounded-xl border border-gray-100 flex items-center gap-1 text-xs hover:bg-gray-50">
          <Filter size={12} /> Filter
        </button>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-[10px] text-gray-400 uppercase tracking-wider border-b border-gray-100">
              <th className="text-left px-4 py-3 font-medium">Order ID</th>
              <th className="text-left px-4 py-3 font-medium">Customer</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
              <th className="text-left px-4 py-3 font-medium">Type</th>
              <th className="text-left px-4 py-3 font-medium">Amount</th>
              <th className="text-left px-4 py-3 font-medium">ETA</th>
              <th className="text-left px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <p className="text-xs font-semibold">{order.id}</p>
                  <p className="text-[10px] text-gray-500">{order.date}</p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <img
                      src="/images/avatar-user.png"
                      alt="Customer"
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-xs">Alex Thompson</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit ${
                      order.status === "active"
                        ? "bg-green-100 text-green-700"
                        : order.status === "completed"
                          ? "bg-gray-100 text-gray-600"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {order.status === "active" && (
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                    )}
                    {order.status === "active"
                      ? "En Route"
                      : order.status === "completed"
                        ? "Completed"
                        : "Pending"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <Fuel size={10} className="text-gray-500" />
                    <span className="text-xs">{order.type}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs font-semibold">
                  {order.total}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <Clock size={10} className="text-gray-500" />
                    {order.duration}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <button className="text-[10px] font-semibold text-gray-500 hover:text-black px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <p className="text-xs text-gray-500">
          Showing {filteredOrders.length} of {orders.length} orders
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
          >
            <ChevronLeft size={14} />
          </button>
          {[1, 2, 3].map((p) => (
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
          <span className="px-1 text-xs text-gray-400">...</span>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg text-xs hover:bg-gray-100">
            9
          </button>
          <button
            onClick={() => setPage(Math.min(9, page + 1))}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
