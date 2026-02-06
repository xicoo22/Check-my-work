import React, { useRef } from 'react'; // Importar useRef
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Mic2, LayoutList, Laptop2, Volume2, Heart } from 'lucide-react';

const formatTime = (seconds) => {
    if (!seconds) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
};

const Player = ({ 
    currentTrack, 
    isShuffle, 
    onToggleShuffle, 
    isPlaying, 
    onPlayPause, 
    onNext, 
    onPrev,
    currentTime, // Recebe tempo atual
    duration,    // Recebe duração total
    onSeek       // Função para mudar o tempo
}) => {
  
  const progressBarRef = useRef(null);

  // Calcula a largura da barra em %
  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  // Lógica para clicar na barra e mudar o tempo
  const handleBarClick = (e) => {
      if (!duration || !onSeek) return;
      
      const rect = progressBarRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left; // Onde clicou dentro da barra
      const width = rect.width;
      const newTime = (clickX / width) * duration;
      
      onSeek(newTime);
  };

  return (
    <div className="h-[90px] bg-black flex items-center justify-between px-4 z-50 select-none border-t border-[#282828]">
      
      {/* 1. Lado Esquerdo: Info */}
      <div className="flex items-center gap-4 w-[30%]">
        {currentTrack ? (
            <>
                <img src={currentTrack.image} alt="Cover" className="h-14 w-14 rounded shadow-lg object-cover" />
                <div className="flex flex-col justify-center overflow-hidden">
                    <div className="text-white font-medium hover:underline cursor-pointer truncate text-sm">
                        {currentTrack.title}
                    </div>
                    <div className="text-[#b3b3b3] text-xs hover:underline cursor-pointer hover:text-white truncate">
                        {currentTrack.artist}
                    </div>
                </div>
                <button className="text-[#b3b3b3] hover:text-white ml-2 hidden lg:block transition">
                   <Heart size={16} />
                </button>
            </>
        ) : (
            <div className="flex items-center gap-4">
                <div className="h-14 w-14 bg-[#282828] rounded animate-pulse"></div>
                <div className="flex flex-col gap-2">
                    <div className="h-3 w-20 bg-[#282828] rounded"></div>
                    <div className="h-3 w-32 bg-[#282828] rounded"></div>
                </div>
            </div>
        )}
      </div>

      {/* 2. Centro: Controlos */}
      <div className="flex flex-col items-center max-w-[40%] w-full gap-2">
        <div className="flex items-center gap-6">
          <button 
            onClick={onToggleShuffle}
            className={`transition ${isShuffle ? 'text-green-500' : 'text-[#b3b3b3] hover:text-white'}`}
            title="Shuffle"
          >
            <Shuffle size={16} />
          </button>
          
          <button onClick={onPrev} className="text-[#b3b3b3] hover:text-white transition hover:scale-105 active:scale-95">
            <SkipBack size={20} fill="currentColor" />
          </button>
          
          <button 
            onClick={onPlayPause}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition active:scale-95"
          >
            {isPlaying ? (
                <Pause size={16} fill="black" className="text-black" />
            ) : (
                <Play size={16} fill="black" className="text-black ml-0.5" />
            )}
          </button>
          
          <button onClick={onNext} className="text-[#b3b3b3] hover:text-white transition hover:scale-105 active:scale-95">
            <SkipForward size={20} fill="currentColor" />
          </button>
          
          <button className="text-[#b3b3b3] hover:text-white transition">
            <Repeat size={16} />
          </button>
        </div>
        
        {/* BARRA DE PROGRESSO FUNCIONAL */}
        <div className="w-full flex items-center gap-2 text-xs text-[#b3b3b3] font-mono">
            {/* Tempo Atual */}
            <span className="min-w-[40px] text-right">{formatTime(currentTime)}</span>
            
            {/* Barra Interativa */}
            <div 
                ref={progressBarRef}
                onClick={handleBarClick}
                className="h-1 flex-1 bg-[#4d4d4d] rounded-full group cursor-pointer relative py-2 bg-clip-content" 
                // py-2 aumenta a área clicável sem aumentar a barra visualmente
            >
                {/* Fundo da Barra (Cinza escuro) - A classe bg-clip-content acima trata disto, ou usamos um div interno */}
                
                {/* Progresso (Branco / Verde) */}
                <div 
                    style={{ width: `${progressPercent}%` }} 
                    className="h-full bg-white group-hover:bg-green-500 rounded-full relative top-0"
                >
                    {/* Bolinha (Thumb) */}
                    <div className="hidden group-hover:block absolute right-0 -top-1 w-3 h-3 bg-white rounded-full shadow border border-black/10 transform translate-x-1/2"></div>
                </div>
            </div>

            {/* Duração Total */}
            <span className="min-w-[40px]">{formatTime(duration)}</span>
        </div>
      </div>

      {/* 3. Lado Direito */}
      <div className="flex items-center justify-end gap-3 w-[30%] text-[#b3b3b3]">
        <Mic2 size={16} className="hover:text-white cursor-pointer" />
        <LayoutList size={16} className="hover:text-white cursor-pointer" />
        <Laptop2 size={16} className="hover:text-white cursor-pointer" />
        <div className="flex items-center gap-2 w-24 group">
            <Volume2 size={16} className="hover:text-white cursor-pointer" />
            <div className="h-1 flex-1 bg-[#4d4d4d] rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-[#b3b3b3] group-hover:bg-green-500 rounded-full"></div>
            </div>
        </div>
      </div>
      
    </div>
  );
};

export default Player;