import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { PanelLeftClose, PanelRightClose, Library, Plus, ArrowRight, Search, ListFilter, Play, Pause } from 'lucide-react';

// --- 1. TOOLTIP COMPONENT ---
const Tooltip = ({ text, subtext, author, rect, visible }) => {
    if (!visible || !rect) return null;

    return createPortal(
        <div 
            className="fixed z-[100] bg-[#282828] text-white text-sm rounded-md shadow-[0_8px_24px_rgba(0,0,0,0.5)] px-3 py-2 pointer-events-none transition-opacity duration-200 border border-[#ffffff1a] animate-fade-in"
            style={{ 
                left: `${rect.right + 12}px`, 
                top: `${rect.top + (rect.height / 2)}px`,
                transform: 'translateY(-50%)', 
                opacity: visible ? 1 : 0
            }}
        >
            <div className="font-bold mb-0.5 whitespace-nowrap">{text}</div>
            <div className="text-[#b3b3b3] text-xs whitespace-nowrap">
                <span className="capitalize">{subtext || 'Album'}</span> • {author || 'Francisco Andrade'}
            </div>
            <div className="absolute left-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[6px] border-r-[#282828]"></div>
        </div>,
        document.body
    );
};

// --- 2. SIDEBAR ITEM ---
const SidebarItem = ({ playlist, isCollapsed, isSelected, isPlayingThis, isContext, onSelect, onPlay }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);
    const [itemRect, setItemRect] = useState(null);
    const hoverTimeoutRef = useRef(null);
    const itemRef = useRef(null);
    const Icon = playlist.icon;

    const handleMouseEnter = () => {
        setIsHovered(true);
        if (isCollapsed) {
            if (itemRef.current) setItemRect(itemRef.current.getBoundingClientRect());
            hoverTimeoutRef.current = setTimeout(() => setShowTooltip(true), 1000);
        }
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setShowTooltip(false);
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };

    // Logic: Only show overlay if Expanded AND Hovered
    const showOverlay = !isCollapsed && isHovered;

    return (
        <>
            <div 
                ref={itemRef}
                onClick={() => onSelect(playlist)} // Normal click opens view
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className={`
                    flex items-center gap-3 p-2 rounded-md cursor-pointer group/item relative
                    ${isCollapsed ? 'justify-center' : ''} 
                    ${isSelected ? 'bg-[#232323]' : 'hover:bg-[#1a1a1a]'}
                `}
            >
                {/* ICON AREA */}
                <div className={`relative flex-shrink-0 ${isCollapsed ? 'w-12 h-12' : 'w-12 h-12'}`}>
                    
                    {/* LOGIC UPDATE: Check for Image first, else Gradient+Icon */}
                    {playlist.imageUrl ? (
                        <img 
                            src={playlist.imageUrl} 
                            alt={playlist.title} 
                            className="w-full h-full object-cover rounded-[4px] shadow-sm"
                        />
                    ) : (
                        <div className={`w-full h-full bg-gradient-to-br ${playlist.coverColor} rounded-[4px] flex items-center justify-center`}>
                            {Icon && <Icon size={isCollapsed ? 20 : 24} className="text-white drop-shadow-md opacity-80" />}
                        </div>
                    )}

                    {/* PLAY BUTTON OVERLAY */}
                    {!isCollapsed && (
                        <div 
                            onClick={(e) => {
                                e.stopPropagation(); 
                                onPlay(e, playlist);
                            }}
                            className={`
                                absolute inset-0 bg-black/60 rounded-[4px] flex items-center justify-center transition-opacity duration-200 z-10
                                ${showOverlay ? 'opacity-100' : 'opacity-0 pointer-events-none'}
                            `}
                        >
                            {isPlayingThis ? (
                                <Pause size={20} fill="white" className="text-white pointer-events-none" />
                            ) : (
                                <Play size={20} fill="white" className="text-white pointer-events-none" />
                            )}
                        </div>
                    )}
                </div>
                
                {/* TEXT INFO */}
                {!isCollapsed && (
                    <div className="overflow-hidden flex-1">
                        <p className={`font-medium truncate text-[0.95rem] transition-colors ${isContext ? 'text-[#1ed760]' : (isSelected ? 'text-white' : 'text-white group-hover/item:text-white')}`}>
                            {playlist.title}
                        </p>
                        <p className="text-xs truncate flex items-center gap-1 text-[#b3b3b3]">
                           <span>{playlist.type}</span> • <span>Francisco Andrade</span>
                        </p>
                    </div>
                )}
                
                {/* EQ ANIMATION (Playing + Expanded + Not Hovering Play Button) */}
                {!isCollapsed && isPlayingThis && !showOverlay && (
                     <div className="ml-auto text-[#1ed760]">
                        <img src="https://open.spotifycdn.com/cdn/images/equaliser-animated-green.f93a2ef4.gif" className="h-4 w-4" alt="playing"/>
                     </div>
                )}
            </div>

            {/* TOOLTIP */}
            <Tooltip 
                text={playlist.title}
                subtext={playlist.type}
                author="Francisco Andrade"
                rect={itemRect}
                visible={showTooltip && isCollapsed} 
            />
        </>
    );
};

// --- 3. MAIN SIDEBAR ---
const Sidebar = ({ 
    isCollapsed, 
    toggleCollapse, 
    playlists, 
    onSelectPlaylist, 
    selectedId,
    onPlayTrack,
    currentTrack,
    isPlaying,
    isShuffle
}) => {

  const getRandomTrack = (tracks) => {
    if (!tracks || tracks.length === 0) return null;
    return tracks[Math.floor(Math.random() * tracks.length)];
  };

  const handleSidebarPlay = (e, playlist) => {
    // 1. Stop propagation to prevent the row click (we handle navigation manually below)
    if (e && e.stopPropagation) e.stopPropagation();

    // 2. Play Logic
    const isThisPlaylistContext = currentTrack?.playlistContext?.id === playlist.id;

    if (isThisPlaylistContext && currentTrack) {
        onPlayTrack(currentTrack, playlist);
    } else {
        const tracks = playlist.tracks || playlist.songs || [];
        if (tracks.length > 0) {
            if (isShuffle) {
                const track = getRandomTrack(tracks);
                if (track) onPlayTrack(track, playlist);
            } else {
                onPlayTrack(tracks[0], playlist);
            }
        }
    }

    // 3. Navigate to Album View Logic (NEW)
    // This ensures clicking play ALSO opens the playlist page
    if (onSelectPlaylist) {
        onSelectPlaylist(playlist);
    }
  };

  return (
    <div className={`bg-[#121212] h-full rounded-lg flex flex-col text-[#b3b3b3] transition-all duration-300 w-full group/sidebar`}>
      
      {/* HEADER */}
      <div className={`h-[60px] flex items-center shadow-sm ${isCollapsed ? 'justify-center px-2' : 'px-4'}`}>
        <div 
            className={`flex items-center cursor-pointer transition relative h-full ${isCollapsed ? 'w-full justify-center' : 'flex-1'}`}
            onClick={toggleCollapse}
            title={isCollapsed ? "Expandir Biblioteca" : "Colapsar Biblioteca"}
        >
            <div className={`flex items-center justify-center transition-all duration-300 ease-in-out overflow-hidden ${isCollapsed ? 'w-full' : 'w-0 opacity-0 group-hover/sidebar:w-8 group-hover/sidebar:opacity-100'}`}>
                <div className="text-[#b3b3b3] group-hover:text-white transition-colors whitespace-nowrap">
                    {isCollapsed ? (
                        <div className="relative w-6 h-6 flex items-center justify-center">
                            <Library size={24} className="absolute inset-0 transition-all duration-300 opacity-100 scale-100 group-hover/sidebar:opacity-0 group-hover/sidebar:scale-75" />
                            <PanelRightClose size={24} className="absolute inset-0 transition-all duration-300 opacity-0 scale-75 group-hover/sidebar:opacity-100 group-hover/sidebar:scale-100" />
                        </div>
                    ) : (
                        <PanelLeftClose size={24} />
                    )}
                </div>
            </div>
            {!isCollapsed && (
                <div className="flex items-center transition-colors group-hover:text-white whitespace-nowrap overflow-hidden">
                    <span className="font-bold text-md select-none">A Tua Biblioteca</span>
                </div>
            )}
        </div>
        {!isCollapsed && (
          <div className="flex items-center gap-1 ml-auto">
             <button className="p-1.5 hover:bg-[#1f1f1f] rounded-full hover:text-white transition"><Plus size={20} /></button>
             <button className="p-1.5 hover:bg-[#1f1f1f] rounded-full hover:text-white transition"><ArrowRight size={20} /></button>
          </div>
        )}
      </div>
      
      {/* CONTENT */}
      <div className={`flex-1 overflow-y-auto ${isCollapsed ? 'items-center px-2' : 'px-2'}`}>
        {!isCollapsed && (
            <div className="px-2 mb-4">
               <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar">
                  <span className="bg-[#232323] px-3 py-1.5 rounded-full text-xs font-medium text-white cursor-pointer hover:bg-[#2a2a2a] whitespace-nowrap transition">Projetos</span>
                  <span className="bg-[#232323] px-3 py-1.5 rounded-full text-xs font-medium text-white cursor-pointer hover:bg-[#2a2a2a] whitespace-nowrap transition">Skills</span>
               </div>
               <div className="flex justify-between items-center text-[#b3b3b3] px-1">
                   <Search size={16} className="hover:text-white cursor-pointer" />
                   <div className="flex items-center gap-1 text-xs hover:text-white cursor-pointer hover:scale-105 transition">
                      <span>Recentes</span>
                      <ListFilter size={16} />
                   </div>
               </div>
            </div>
        )}

        <div className="flex flex-col gap-0.5 pb-4">
          {playlists.map((playlist) => {
             const isContext = currentTrack?.playlistContext?.id === playlist.id; 
             const isPlayingThis = isContext && isPlaying;

             return (
                 <SidebarItem 
                    key={playlist.id}
                    playlist={playlist}
                    isCollapsed={isCollapsed}
                    isSelected={selectedId === playlist.id}
                    isContext={isContext}
                    isPlayingThis={isPlayingThis}
                    onSelect={onSelectPlaylist}
                    onPlay={handleSidebarPlay}
                 />
             );
          })}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;