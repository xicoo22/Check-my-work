import { ChevronLeft, ChevronRight, Search, Home, Bell, Users, User } from 'lucide-react';

const TopNav = ({ toggleRightSidebar, isRightSidebarOpen, onBack, onForward, canGoBack }) => {
  return (
    <div className="h-[64px] bg-black flex items-center justify-between px-6 sticky top-0 z-20 rounded-t-lg">
      
      {/* Esquerda: Navegação (Agora funcional) */}
      <div className="flex items-center gap-2">
        <button
            onClick={onBack}
            disabled={!canGoBack}
            aria-label="Go back"
            className={`p-1 rounded-full transition ${canGoBack ? 'bg-black text-white cursor-pointer' : 'bg-black/50 text-gray-500 cursor-not-allowed'}`}
        >
          <ChevronLeft size={22} />
        </button>
        <button
            onClick={onForward}
            disabled
            aria-label="Go forward"
            className="bg-black/50 p-1 rounded-full text-gray-500 cursor-not-allowed"
        >
          <ChevronRight size={22} />
        </button>
      </div>

       {/* Centro: Home e Pesquisa */}
      <div className="flex items-center gap-2 flex-1 max-w-lg ml-4">
         <button
            onClick={onBack}
            aria-label="Home"
            className="bg-[#1f1f1f] p-2.5 rounded-full text-white hover:scale-105 transition"
        >
             <Home size={20} />
         </button>
         
         <div className="flex items-center gap-2 bg-[#1f1f1f] hover:bg-[#2a2a2a] flex-1 rounded-full px-3 py-2.5 group cursor-text transition border border-transparent hover:border-gray-600">
            <Search size={20} className="text-gray-400 group-hover:text-white" />
            <input 
                type="text" 
                placeholder="O que queres construir?" 
                className="bg-transparent border-none outline-none text-white placeholder-gray-400 text-sm w-full font-medium"
            />
         </div>
      </div>

      {/* Direita: Ações */}
      <div className="flex items-center gap-4 pl-4">
        <button className="text-gray-400 hover:text-white hover:scale-105 transition hidden lg:block text-sm font-bold hover:underline">
            Explorar Premium
        </button>
        <button aria-label="Notifications" className="text-gray-400 hover:text-white hover:scale-105 transition">
          <Bell size={20} />
        </button>
        <button
            onClick={toggleRightSidebar}
            aria-label={isRightSidebarOpen ? 'Close Friend Activity' : 'Open Friend Activity'}
            aria-pressed={isRightSidebarOpen}
            className={`p-1 rounded-full transition hover:scale-105 ${isRightSidebarOpen ? 'text-green-500' : 'text-gray-400 hover:text-white'}`}
        >
          <Users size={20} />
        </button>
        <button aria-label="Profile" className="bg-[#1f1f1f] p-1 rounded-full hover:scale-105 transition">
            <User size={20} className="text-white p-0.5" />
        </button>
      </div>
    </div>
  );
};

export default TopNav;