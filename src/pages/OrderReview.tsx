import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, User, ChevronRight, ShieldCheck, MapPin } from 'lucide-react';

export default function OrderReview() {
  const navigate = useNavigate();

  const orderDetails = {
    type: 'Domestic XL Fill',
    subtitle: 'High Octane Blend',
    image: '/images/cylinder-12kg.png',
    size: '45kg',
    fill: '100%',
    time: '25m',
    fee: '$4.50',
    cylinderPrice: '$103.50',
    pricePerKg: '$2.30/kg',
    deliveryFee: '$4.50',
    safety: 'INCLUDED',
    total: '$108.00',
    address: '221B Baker Street, London',
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate(-1)} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold tracking-tight">GasRush</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative">
            <Bell size={20} className="text-gray-700" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-black rounded-full" />
          </button>
          <button onClick={() => navigate('/profile')}>
            <User size={20} className="text-gray-700" />
          </button>
        </div>
      </div>

      <div className="px-5">
        <h2 className="text-lg font-bold mb-0.5">Order Summary</h2>
        <p className="text-xs text-gray-500 mb-4">Review your fuel delivery details</p>

        {/* Product Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <img src={orderDetails.image} alt="Cylinder" className="w-12 h-12 object-contain" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold mb-0.5">PREMIUM LPG</p>
              <p className="text-base font-bold mb-0.5">{orderDetails.type}</p>
              <div className="flex items-center gap-1">
                <ShieldCheck size={10} className="text-green-500" />
                <span className="text-xs text-gray-500">{orderDetails.subtitle}</span>
              </div>
            </div>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { label: 'Size', value: orderDetails.size },
              { label: 'Fill', value: orderDetails.fill },
              { label: 'Time', value: orderDetails.time },
              { label: 'Fee', value: orderDetails.fee },
            ].map(spec => (
              <div key={spec.label} className="bg-gray-50 rounded-xl p-2 text-center">
                <p className="text-[9px] text-gray-400">{spec.label}</p>
                <p className="text-xs font-bold">{spec.value}</p>
              </div>
            ))}
          </div>

          {/* Price Breakdown */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Cylinder Refill (45kg)</span>
              <span className="text-sm font-semibold">{orderDetails.cylinderPrice}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-600">Price per kg</span>
                <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 rounded-full">{orderDetails.pricePerKg}</span>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Priority Delivery Fee</span>
              <span className="text-sm font-semibold">{orderDetails.deliveryFee}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Safety Inspection</span>
              <span className="text-xs font-semibold text-green-600">{orderDetails.safety}</span>
            </div>
          </div>

          {/* Total */}
          <div className="bg-black rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-400 mb-0.5">Total Amount</p>
              <p className="text-2xl font-bold text-white">{orderDetails.total}</p>
            </div>
            <span className="text-[10px] text-gray-400 bg-gray-800 px-2 py-1 rounded-full">VAT Included</span>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
          <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center flex-shrink-0">
            <MapPin size={16} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold">Delivery Address</p>
            <p className="text-xs text-gray-500 truncate">{orderDetails.address}</p>
          </div>
          <button className="text-xs font-semibold hover:text-gray-600">Edit</button>
        </div>
      </div>

      {/* Place Order Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur border-t border-gray-100">
        <button
          onClick={() => {
            alert('Order placed successfully!');
            navigate('/home');
          }}
          className="w-full h-12 bg-black text-white rounded-full font-medium text-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
        >
          Place Order <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
