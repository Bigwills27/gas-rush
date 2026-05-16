import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, User, ChevronRight, Camera, RotateCcw, CheckCircle } from 'lucide-react';

export default function RiderLogTag() {
  const navigate = useNavigate();
  const [tagCode, setTagCode] = useState('');
  const [verified, setVerified] = useState(false);

  const handleKeypadPress = (key: string) => {
    if (key === 'backspace') {
      setTagCode(prev => prev.slice(0, -1));
      setVerified(false);
    } else if (key === 'clear') {
      setTagCode('');
      setVerified(false);
    } else if (tagCode.length < 6) {
      const newCode = tagCode + key;
      setTagCode(newCode);
      if (newCode.length === 6) {
        setVerified(true);
      }
    }
  };

  const keypadLayout = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['clear', '0', 'backspace'],
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate(-1)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <ChevronLeft size={20} className="text-white" />
          </button>
          <h1 className="text-lg font-bold tracking-tight text-white">Scan Cylinder Tag</h1>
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

      <div className="px-5">
        <p className="text-xs text-gray-400 mb-4">Verify cylinder before delivery</p>

        {/* Camera Viewfinder */}
        <div className="relative w-full aspect-square max-w-xs mx-auto mb-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden">
          <img
            src="/images/cylinder-tag.png"
            alt="Cylinder tag"
            className="w-full h-full object-cover opacity-80"
          />
          {/* Viewfinder overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 border-2 border-white/40 rounded-2xl relative">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white" />
            </div>
          </div>
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur rounded-full px-2.5 py-1.5">
            <Camera size={12} />
            <span className="text-[10px] font-medium">Manual Entry</span>
          </div>
        </div>

        {/* Tag Code Display */}
        <div className="mb-6">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold mb-2 text-center">CYLINDER TAG CODE</p>
          <div className="flex justify-center gap-2 mb-2">
            {[0, 1, 2, 3, 4, 5].map(i => (
              <div
                key={i}
                className={`w-10 h-12 rounded-xl flex items-center justify-center text-xl font-bold transition-colors ${
                  tagCode[i] ? 'bg-white text-black' : 'bg-gray-800 text-gray-600'
                }`}
              >
                {tagCode[i] || ''}
              </div>
            ))}
          </div>
          {verified && (
            <div className="flex items-center justify-center gap-1 text-green-500">
              <CheckCircle size={12} />
              <span className="text-xs font-medium">Tag Verified</span>
            </div>
          )}
        </div>

        {/* Keypad */}
        <div className="max-w-xs mx-auto">
          <div className="grid grid-cols-3 gap-2">
            {keypadLayout.flat().map(key => (
              <button
                key={key}
                onClick={() => handleKeypadPress(key)}
                className={`h-12 rounded-xl flex items-center justify-center text-sm font-semibold transition-colors ${
                  key === 'clear'
                    ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    : key === 'backspace'
                    ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}
              >
                {key === 'backspace' ? <RotateCcw size={16} /> : key === 'clear' ? 'C' : key}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Verify Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gray-900/80 backdrop-blur border-t border-gray-800">
        <button
          onClick={() => {
            if (tagCode.length === 6) {
              navigate('/rider/complete/GR-9821');
            } else {
              alert('Please enter a 6-digit tag code');
            }
          }}
          className={`w-full h-12 rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-colors ${
            tagCode.length === 6
              ? 'bg-white text-black hover:bg-gray-100'
              : 'bg-gray-700 text-gray-400'
          }`}
        >
          Verify Tag <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
