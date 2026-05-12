import { X, UserPlus } from 'lucide-react';

const RightSidebar = ({ onClose }) => {
  return (
    <div className="w-full h-full bg-[#121212] flex flex-col p-4 border-l border-[#282828] overflow-hidden">
      <div className="flex items-center justify-between mb-6 h-[28px]">
        <h2 className="text-white font-bold text-base">Friend Activity</h2>
        <div className="flex gap-2">
            {/* O X substitui o UserPlus e chama o onClose (passado pelo App.jsx) */}
            <button onClick={onClose} aria-label="Close Friend Activity" className="text-[#b3b3b3] hover:text-white transition">
                <X size={20} />
            </button>
        </div>
      </div>

      <p className="text-[#b3b3b3] text-sm mb-6">See what your friends are playing.</p>
      
      {/* Placeholder Friends List */}
      <div className="flex flex-col gap-4 opacity-50 overflow-y-auto no-scrollbar">
          {[1,2,3,4,5].map(i => (
              <div key={i} className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-700 shrink-0"></div>
                  <div className="flex flex-col gap-2 w-full">
                      <div className="h-2 bg-gray-700 rounded w-1/2"></div>
                      <div className="h-2 bg-gray-700 rounded w-3/4"></div>
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
};

export default RightSidebar;