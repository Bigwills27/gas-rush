import { useState } from 'react';
import { Calendar, Building2, Factory, Package, Save } from 'lucide-react';
import AdminLayout from '@/components/AdminLayout';
import { useApp } from '@/context/AppContext';

export default function AdminPricing() {
  const { pricingConfigs } = useApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ pricePerKg: '', refillPrice: '', deliveryFee: '' });

  const iconMap: Record<string, typeof Calendar> = {
    calendar: Calendar,
    building: Building2,
    factory: Factory,
  };

  const handleEdit = (config: typeof pricingConfigs[0]) => {
    setEditingId(config.id);
    setEditForm({ pricePerKg: config.pricePerKg, refillPrice: config.refillPrice, deliveryFee: config.deliveryFee });
  };

  const handleSave = () => {
    setEditingId(null);
  };

  return (
    <AdminLayout>
      <h2 className="text-xl font-bold mb-5">Pricing Configuration</h2>

      {/* Pricing Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {pricingConfigs.map(config => {
          const IconComp = iconMap[config.icon] || Package;
          return (
            <div key={config.id} className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <IconComp size={18} className="text-gray-700" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{config.category}</p>
                  <p className="text-sm font-bold">{config.name}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Price per kg</span>
                  {editingId === config.id ? (
                    <input
                      type="text"
                      value={editForm.pricePerKg}
                      onChange={e => setEditForm(f => ({ ...f, pricePerKg: e.target.value }))}
                      className="w-20 h-7 px-2 bg-gray-100 rounded-lg text-xs font-semibold text-right outline-none"
                    />
                  ) : (
                    <span className="text-sm font-bold">{config.pricePerKg}</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Refill Price</span>
                  {editingId === config.id ? (
                    <input
                      type="text"
                      value={editForm.refillPrice}
                      onChange={e => setEditForm(f => ({ ...f, refillPrice: e.target.value }))}
                      className="w-20 h-7 px-2 bg-gray-100 rounded-lg text-xs font-semibold text-right outline-none"
                    />
                  ) : (
                    <span className="text-sm font-bold">{config.refillPrice}</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Delivery Fee</span>
                  {editingId === config.id ? (
                    <input
                      type="text"
                      value={editForm.deliveryFee}
                      onChange={e => setEditForm(f => ({ ...f, deliveryFee: e.target.value }))}
                      className="w-20 h-7 px-2 bg-gray-100 rounded-lg text-xs font-semibold text-right outline-none"
                    />
                  ) : (
                    <span className="text-sm font-bold">{config.deliveryFee}</span>
                  )}
                </div>
              </div>

              {editingId === config.id ? (
                <button
                  onClick={handleSave}
                  className="w-full mt-4 h-9 bg-black text-white rounded-xl text-xs font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-1"
                >
                  <Save size={12} /> Save Changes
                </button>
              ) : (
                <button
                  onClick={() => handleEdit(config)}
                  className="w-full mt-4 h-9 border border-gray-200 rounded-xl text-xs font-medium hover:bg-gray-50 transition-colors"
                >
                  Edit Pricing
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick Update Form */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="text-sm font-bold mb-4">Quick Update</h3>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Cylinder Type</label>
            <select className="w-full h-9 px-3 bg-gray-100 rounded-xl text-xs outline-none border-none">
              <option>9kg Domestic</option>
              <option>19kg Commercial</option>
              <option>48kg Industrial</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Price per kg</label>
            <input
              type="text"
              defaultValue="$2.45"
              className="w-full h-9 px-3 bg-gray-100 rounded-xl text-xs outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Delivery Fee</label>
            <input
              type="text"
              defaultValue="$5.00"
              className="w-full h-9 px-3 bg-gray-100 rounded-xl text-xs outline-none"
            />
          </div>
        </div>
        <button className="h-9 px-6 bg-black text-white rounded-xl text-xs font-medium hover:bg-gray-800 transition-colors">
          Update Pricing
        </button>
      </div>
    </AdminLayout>
  );
}
