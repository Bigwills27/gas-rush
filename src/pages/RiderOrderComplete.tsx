import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Bell, User, CheckCircle, ChevronRight, CreditCard } from 'lucide-react';

export default function RiderOrderComplete() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');

  const orderTotal = 84.50;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/rider/jobs')} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <ChevronLeft size={20} className="text-white" />
          </button>
          <h1 className="text-lg font-bold tracking-tight">Delivery Completed</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative">
            <Bell size={20} className="text-white" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-white rounded-full" />
          </button>
          <button>
            <User size={20} className="text-white" />
          </button>
        </div>
      </div>

      <div className="px-5 mt-4">
        {/* Success */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-3">
            <CheckCircle size={32} className="text-white" />
          </div>
          <h2 className="text-xl font-bold mb-1">Delivery Completed</h2>
          <p className="text-xs text-gray-400">Order {id} - {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </div>

        {/* Total Earnings */}
        <div className="bg-white/5 rounded-2xl p-4 mb-4">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold mb-2">TOTAL EARNINGS</p>
          <p className="text-3xl font-bold">${orderTotal.toFixed(2)}</p>
        </div>

        {/* Order Summary */}
        <div className="bg-white/5 rounded-2xl p-4 mb-4">
          <p className="text-xs font-semibold mb-3">Order Summary</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Fuel Refill (45kg)</span>
              <span className="text-sm font-semibold">$103.50</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Delivery Fee</span>
              <span className="text-sm font-semibold">$5.00</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Service Fee</span>
              <span className="text-sm font-semibold">-$5.00</span>
            </div>
            <div className="border-t border-white/10 pt-2 flex items-center justify-between">
              <span className="text-xs font-bold">Total Cash to Collect</span>
              <span className="text-xl font-bold">${orderTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white/5 rounded-2xl p-4 mb-4">
          <p className="text-xs font-semibold mb-3">Payment Method</p>
          <div className="flex gap-3">
            <button
              onClick={() => setPaymentMethod('cash')}
              className={`flex-1 h-12 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-colors ${
                paymentMethod === 'cash'
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-gray-400 hover:bg-white/20'
              }`}
            >
              Cash
            </button>
            <button
              onClick={() => setPaymentMethod('card')}
              className={`flex-1 h-12 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-colors ${
                paymentMethod === 'card'
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-gray-400 hover:bg-white/20'
              }`}
            >
              <CreditCard size={14} /> Card
            </button>
          </div>
        </div>
      </div>

      {/* Done Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gray-900/80 backdrop-blur border-t border-gray-800">
        <button
          onClick={() => {
            alert('Payment collected! Job complete.');
            navigate('/rider/jobs');
          }}
          className="w-full h-12 bg-white text-black rounded-full font-medium text-sm hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
        >
          Mark as Completed <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
