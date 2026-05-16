import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowDownRight,
  Truck,
  Package,
  TrendingUp,
  Users,
} from "lucide-react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import AdminLayout from "@/components/AdminLayout";
import { useApp } from "@/context/AppContext";

const pinIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-black.png",
  iconSize: [15, 24],
  iconAnchor: [7, 24],
  popupAnchor: [0, -24],
});

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { orders, riders } = useApp();

  const kpis = [
    {
      label: "Total Orders",
      value: "48",
      change: "+12.5%",
      up: true,
      icon: Package,
    },
    {
      label: "Revenue",
      value: "$2,450",
      change: "+8.2%",
      up: true,
      icon: TrendingUp,
    },
    {
      label: "Active Riders",
      value: "3",
      change: "-2.1%",
      up: false,
      icon: Users,
    },
    {
      label: "Completed",
      value: "142",
      change: "+5.3%",
      up: true,
      icon: Truck,
    },
  ];

  const liveOrders = orders.filter(
    (o) => o.status === "active" || o.status === "in-progress",
  );

  const fleetLocations: [number, number][] = [
    [34.0901, -118.4065],
    [34.092, -118.41],
    [34.088, -118.403],
  ];

  return (
    <AdminLayout>
      <h2 className="text-xl font-bold mb-5">Dashboard Overview</h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center">
                <kpi.icon size={16} className="text-gray-700" />
              </div>
              <span
                className={`flex items-center gap-0.5 text-[10px] font-semibold ${
                  kpi.up ? "text-green-600" : "text-red-600"
                }`}
              >
                {kpi.up ? (
                  <ArrowUpRight size={10} />
                ) : (
                  <ArrowDownRight size={10} />
                )}
                {kpi.change}
              </span>
            </div>
            <p className="text-2xl font-bold mb-0.5">{kpi.value}</p>
            <p className="text-xs text-gray-500">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
        {/* Live Orders */}
        <div className="col-span-2">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-50">
              <h3 className="text-sm font-bold">Live Orders</h3>
              <button
                onClick={() => navigate("/admin/orders")}
                className="text-xs text-gray-500 hover:text-black flex items-center gap-0.5"
              >
                View All <ArrowUpRight size={10} />
              </button>
            </div>
            <table className="w-full">
              <thead>
                <tr className="text-[10px] text-gray-400 uppercase tracking-wider">
                  <th className="text-left px-4 py-2 font-medium">Order</th>
                  <th className="text-left px-4 py-2 font-medium">Status</th>
                  <th className="text-left px-4 py-2 font-medium">Amount</th>
                  <th className="text-left px-4 py-2 font-medium">ETA</th>
                </tr>
              </thead>
              <tbody>
                {liveOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <p className="text-xs font-semibold">{order.id}</p>
                      <p className="text-[10px] text-gray-500">{order.type}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] font-semibold px-2 py-0.5 bg-green-100 text-green-700 rounded-full">
                        {order.status === "active" ? "En Route" : "Processing"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold">
                      {order.total}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">
                      {order.duration}
                    </td>
                  </tr>
                ))}
                {orders
                  .filter((o) => o.status === "completed")
                  .slice(0, 2)
                  .map((order) => (
                    <tr
                      key={order.id}
                      className="border-t border-gray-50 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <p className="text-xs font-semibold">{order.id}</p>
                        <p className="text-[10px] text-gray-500">
                          {order.type}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[10px] font-semibold px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                          Completed
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold">
                        {order.total}
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-600">
                        {order.duration}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4 col-span-2 xl:col-span-1">
          {/* Fleet Map */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-50">
              <h3 className="text-sm font-bold">Fleet Distribution</h3>
              <span className="text-[10px] font-semibold px-2 py-0.5 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> Live
              </span>
            </div>
            <div className="h-48">
              <MapContainer
                center={[34.0901, -118.4065]}
                zoom={12}
                className="h-full w-full"
                zoomControl={false}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                {fleetLocations.map((pos, i) => (
                  <Marker key={i} position={pos} icon={pinIcon} />
                ))}
              </MapContainer>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="text-sm font-bold mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => navigate("/admin/pricing")}
                className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-xl text-left hover:bg-gray-100 transition-colors"
              >
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                  <TrendingUp size={14} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold">Update Pricing</p>
                  <p className="text-[10px] text-gray-500">Modify fuel rates</p>
                </div>
              </button>
              <button
                onClick={() => navigate("/admin/fleet")}
                className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-xl text-left hover:bg-gray-100 transition-colors"
              >
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                  <Users size={14} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold">Manage Fleet</p>
                  <p className="text-[10px] text-gray-500">
                    {riders.filter((r) => r.status === "active").length} active
                    riders
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
