import React from 'react';
import { Github, ExternalLink, Disc, Maximize2, Minimize2, PanelRightClose } from 'lucide-react';

const ProjectDetails = ({ currentTrack, isFullScreen, onToggleFullScreen, onCollapse }) => {
  if (!currentTrack) return null;

  const lyrics = currentTrack.lyrics || {
    verse1: "The Problem", verse1Text: "No details available.",
    chorus: "The Solution", chorusText: "Work in progress.",
    verse2: "The Stack", verse2Text: currentTrack.artist
  };

  // --- NOVA LÓGICA DE FECHO INTELIGENTE ---
  const handleSmartClose = (e) => {
      e.stopPropagation();
      
      // 1. Se estivermos em FullScreen, mandamos sair primeiro
      // Isso garante que o estado 'isFullScreen' no App.jsx volta a false
      if (isFullScreen) {
          onToggleFullScreen();
      }
      
      // 2. Imediatamente a seguir, mandamos colapsar
      // O React vai processar isto e o painel vai passar de 100% para fechado (32px)
      // sem ficar preso num estado intermédio estranho.
      onCollapse();
  };

  return (
    <div className="w-full h-full bg-[#121212] flex flex-col border-l border-[#282828] group relative">
      
      {/* 1. HEADER (FIXO) */}
      <div className="h-[60px] w-full flex-shrink-0 flex items-center justify-between px-4 bg-[#121212] shadow-sm z-20">
        
        {/* LADO ESQUERDO: Botão Close + Título */}
        <div className="flex items-center flex-1 min-w-0 h-full overflow-hidden">
            
            {/* O botão agora chama o handleSmartClose */}
            <div className={`
                flex items-center justify-start transition-all duration-300 ease-in-out overflow-hidden flex-shrink-0
                w-0 opacity-0 group-hover:w-8 group-hover:opacity-100 
            `}>
                <button 
                    onClick={handleSmartClose} 
                    className="text-[#b3b3b3] hover:text-white transition-colors flex items-center justify-center"
                    title="Close Panel"
                >
                    <PanelRightClose size={24} />
                </button>
            </div>

            {/* TÍTULO */}
            <div className="flex items-center transition-colors group-hover:text-white whitespace-nowrap overflow-hidden">
                <span className="font-bold text-md select-none truncate">
                    {currentTrack.title}
                </span>
            </div>
        </div>

        {/* LADO DIREITO: Botão Fullscreen */}
        <div className="flex items-center gap-1 ml-auto pl-2">
            <button 
                onClick={onToggleFullScreen} 
                className={`
                    text-[#b3b3b3] hover:text-white transition-all duration-300 ease-in-out
                    opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100
                `}
                title={isFullScreen ? "Exit Full Screen" : "Full Screen"}
            >
                {/* A lógica do App.jsx já trata disto: 
                    Se clicar aqui quando isFullScreen=true, ele volta ao tamanho original (350px) */}
                {isFullScreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
            </button>
        </div>
      </div>

      {/* 2. ÁREA DE CONTEÚDO */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        
        {/* Hero Image */}
        <div className="px-4 py-6">
            <div className={`w-full ${isFullScreen ? 'max-w-2xl mx-auto' : ''} aspect-square rounded-lg overflow-hidden shadow-2xl relative group/image bg-[#282828]`}>
                {currentTrack.image ? (
                    <img src={currentTrack.image} alt="Project" className="w-full h-full object-cover transition duration-500 group-hover/image:scale-105" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#b3b3b3]"><Disc size={64}/></div>
                )}
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                    <h3 className="text-white font-bold text-2xl leading-tight mb-1 drop-shadow-md">{currentTrack.title}</h3>
                    <p className="text-gray-300 font-medium drop-shadow-sm">{currentTrack.artist}</p>
                </div>
            </div>
        </div>

        {/* Content Container */}
        <div className={`${isFullScreen ? 'max-w-3xl mx-auto w-full' : ''}`}>
            
            {/* Story Card */}
            <div className="px-4 mb-6">
                <div className="bg-[#1f1f1f] rounded-xl p-6 flex flex-col gap-6 shadow-lg relative overflow-hidden border border-[#ffffff0a]">
                    <div className="absolute -top-12 -right-12 w-40 h-40 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="relative z-10">
                        <span className="text-[10px] font-black tracking-widest text-[#888] uppercase mb-2 block">Verse 1 • The Problem</span>
                        <p className="text-white text-base font-medium leading-relaxed opacity-90">"{lyrics.verse1Text}"</p>
                    </div>

                    <div className="relative z-10">
                        <span className="text-[10px] font-black tracking-widest text-green-500 uppercase mb-2 block">Chorus • The Solution</span>
                        <p className="text-white text-xl font-bold leading-relaxed">{lyrics.chorusText}</p>
                    </div>

                    <div className="relative z-10">
                        <span className="text-[10px] font-black tracking-widest text-[#888] uppercase mb-2 block">Verse 2 • The Stack</span>
                        <div className="flex flex-wrap gap-2">
                            {lyrics.verse2Text.split('•').map((tech, i) => (
                                <span key={i} className="px-3 py-1 bg-[#2a2a2a] rounded-full text-xs text-white font-bold border border-white/5 hover:border-green-500 transition cursor-default">
                                    {tech.trim()}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Links */}
            <div className="px-4 flex flex-col gap-3 mb-8">
                {currentTrack.links?.github && (
                    <a href={currentTrack.links.github} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-[#1f1f1f] hover:bg-[#2a2a2a] rounded-lg group/link transition border border-[#ffffff05]">
                        <div className="flex items-center gap-3">
                            <Github size={20} className="text-white" />
                            <div className="flex flex-col">
                                <span className="text-white font-bold text-sm">Source Code</span>
                                <span className="text-[#b3b3b3] text-xs">GitHub Repository</span>
                            </div>
                        </div>
                        <ExternalLink size={16} className="text-[#b3b3b3] group-hover/link:text-white" />
                    </a>
                )}{
                currentTrack.links?.live && (
                    <a href={currentTrack.links.live} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-[#1f1f1f] hover:bg-[#2a2a2a] rounded-lg group/link transition border border-[#ffffff05]">
                        <div className="flex items-center gap-3">
                            <ExternalLink size={20} className="text-white" />
                            <div className="flex flex-col">
                                <span className="text-white font-bold text-sm">Live Demo</span>
                                <span className="text-[#b3b3b3] text-xs">View the project in action</span>
                            </div>
                        </div>
                        <ExternalLink size={16} className="text-[#b3b3b3] group-hover/link:text-white" />
                    </a>
                )}
            </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;