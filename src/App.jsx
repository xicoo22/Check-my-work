import { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import TopNav from './components/TopNav'; 
import RightSidebar from './components/RightSidebar'; 
import ProjectDetails from './components/ProjectDetails'; 
import Player from './components/Player';
import { playlists } from './data';
import { ChevronLeft } from 'lucide-react';

function App() {
  // --- LAYOUT STATE ---
  const [leftWidth, setLeftWidth] = useState(300);
  const [rightWidth, setRightWidth] = useState(350);
  const [showRightSidebar, setShowRightSidebar] = useState(true);
  const [isLibraryCollapsed, setIsLibraryCollapsed] = useState(false);
  const [activeView, setActiveView] = useState('friends'); // 'friends' | 'details'
  
  // Estado para controlar se está colapsado (barra fina) ou aberto
  const [isRightCollapsed, setIsRightCollapsed] = useState(false);
  
  // NOVO: Estado para lembrar se o painel estava colapsado antes de abrir os amigos
  const [wasCollapsedBeforeFriends, setWasCollapsedBeforeFriends] = useState(false);

  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  
  // --- MUSIC STATE ---
  const [currentTrack, setCurrentTrack] = useState(null); 
  const [isPlaying, setIsPlaying] = useState(false); 
  const [isShuffle, setIsShuffle] = useState(false);
  
  // --- PROGRESS BAR STATE ---
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef(null);

  const resizingSide = useRef(null);

  // --- RESIZE LOGIC ---
  const startResizingLeft = () => { resizingSide.current = 'left'; setupResizingStyles(); };
  const startResizingRight = () => { resizingSide.current = 'right'; setupResizingStyles(); };
  const setupResizingStyles = () => { document.body.style.cursor = 'col-resize'; document.body.style.userSelect = 'none'; };
  const stopResizing = () => { resizingSide.current = null; document.body.style.cursor = 'default'; document.body.style.userSelect = 'auto'; };
  
  const resize = (e) => {
    if (resizingSide.current === 'left') {
      const newWidth = e.clientX;
      if (newWidth >= 280 && newWidth <= 450) setLeftWidth(newWidth);
    }
    if (resizingSide.current === 'right') {
      const newWidth = window.innerWidth - e.clientX;
      if (newWidth >= 280 && newWidth <= 450) setRightWidth(newWidth);
    }
  };

  useEffect(() => {
    window.addEventListener('mousemove', resize);
    window.addEventListener('mouseup', stopResizing);
    return () => {
        window.removeEventListener('mousemove', resize);
        window.removeEventListener('mouseup', stopResizing);
    };
  }, []);

  // --- AUDIO LOGIC ---
  useEffect(() => {
      if (audioRef.current) {
          if (isPlaying) {
              audioRef.current.play().catch(e => console.log("Erro playback:", e));
          } else {
              audioRef.current.pause();
          }
      }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
      if (audioRef.current) {
          audioRef.current.volume = volume;
      }
  }, [volume]);

  const handleTimeUpdate = () => { if (audioRef.current) setCurrentTime(audioRef.current.currentTime); };
  const handleLoadedMetadata = () => { if (audioRef.current) setDuration(audioRef.current.duration); };
  const handleSeek = (newTime) => { if (audioRef.current) { audioRef.current.currentTime = newTime; setCurrentTime(newTime); }};

  const handlePlayTrack = (track, playlistContext = null, forcePlay = false) => {
    if (currentTrack?.id === track.id && !forcePlay) {
        setIsPlaying(!isPlaying); 
        return;
    }

    const trackWithContext = { 
        ...track, 
        playlistContext: playlistContext || selectedPlaylist || currentTrack?.playlistContext 
    };

    setCurrentTrack(trackWithContext);
    setIsPlaying(true); 

    // Ao dar Play, abrimos sempre os detalhes completos
    setActiveView('details'); 
    setIsRightCollapsed(false);
    if (!showRightSidebar) setShowRightSidebar(true);
  };

  const togglePlayPause = () => { if (currentTrack) setIsPlaying(!isPlaying); };

  const getContextTracks = () => {
      if (!currentTrack?.playlistContext) return [];
      return currentTrack.playlistContext.tracks || currentTrack.playlistContext.songs || [];
  };

  const handleNext = () => {
      const tracks = getContextTracks();
      if (tracks.length === 0) return;
      let nextTrack;
      const currentIndex = tracks.findIndex(t => t.id === currentTrack.id);

      if (isShuffle) {
          if (tracks.length === 1) nextTrack = tracks[0];
          else {
              let randomIndex;
              do { randomIndex = Math.floor(Math.random() * tracks.length); } while (randomIndex === currentIndex);
              nextTrack = tracks[randomIndex];
          }
      } else {
          const nextIndex = (currentIndex + 1) % tracks.length;
          nextTrack = tracks[nextIndex];
      }
      handlePlayTrack(nextTrack, currentTrack.playlistContext, true);
  };

  const handlePrev = () => {
      const tracks = getContextTracks();
      if (tracks.length === 0) return;
      if (audioRef.current && audioRef.current.currentTime > 3) { audioRef.current.currentTime = 0; return; }
      const currentIndex = tracks.findIndex(t => t.id === currentTrack.id);
      const prevIndex = currentIndex <= 0 ? tracks.length - 1 : currentIndex - 1;
      handlePlayTrack(tracks[prevIndex], currentTrack.playlistContext, true);
  };

  // --- LÓGICA DO BOTÃO FRIENDS (TOPNAV) ---
  const handleFriendsToggle = () => {
    // Se já estamos a ver os amigos, vamos fechar
    if (showRightSidebar && activeView === 'friends') {
        if (currentTrack) {
            // VOLTAR PARA DETALHES
            setActiveView('details');
            // RECUPERAR O ESTADO (Colapsado ou Aberto) que estava antes
            setIsRightCollapsed(wasCollapsedBeforeFriends);
        } else {
            // FECHAR TUDO (Caso 3)
            setShowRightSidebar(false);
        }
    } 
    // Se não estamos a ver amigos, vamos abrir
    else {
        // Antes de mudar, guardamos como estava o painel
        if (showRightSidebar && activeView === 'details') {
            setWasCollapsedBeforeFriends(isRightCollapsed);
        } else {
            // Se estava fechado, assumimos que ao voltar, queremos aberto (ou podes por true para colapsado)
            setWasCollapsedBeforeFriends(false);
        }

        setActiveView('friends');
        setShowRightSidebar(true);
        setIsRightCollapsed(false); // Friends view tem de estar sempre aberta
    }
  };

  // --- LÓGICA DO BOTÃO "X" NA RIGHTSIDEBAR ---
  const handleCloseFriends = () => {
      if (currentTrack) {
          // Caso 1 e 2: Tem música, volta para detalhes restaurando o estado
          setActiveView('details');
          setIsRightCollapsed(wasCollapsedBeforeFriends);
      } else {
          // Caso 3: Não tem música, fecha tudo
          setShowRightSidebar(false);
      }
  };

  return (
   <div className="h-dvh bg-black text-white flex flex-col overflow-hidden font-sans select-none">
      
      {currentTrack && (
          <audio 
            ref={audioRef}
            src={currentTrack.audioUrl || currentTrack.src} 
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={handleNext} 
          />
      )}

      <div className="flex-shrink-0 z-30">
          <TopNav 
            toggleRightSidebar={handleFriendsToggle} 
            isRightSidebarOpen={showRightSidebar && activeView === 'friends'}
            onBack={() => setSelectedPlaylist(null)}
            canGoBack={selectedPlaylist !== null}
          />
      </div>

      <div className="flex-1 flex overflow-hidden gap-0 relative p-2 pt-0">
         {!isFullScreen && (
            <>
                <div style={{ width: isLibraryCollapsed ? '72px' : `${leftWidth}px` }} className="h-full flex-shrink-0 transition-[width] duration-300 rounded-lg overflow-hidden">
                    <Sidebar 
                        isCollapsed={isLibraryCollapsed} 
                        toggleCollapse={() => setIsLibraryCollapsed(!isLibraryCollapsed)}
                        playlists={playlists}
                        onSelectPlaylist={setSelectedPlaylist}
                        selectedId={selectedPlaylist?.id}
                        onPlayTrack={handlePlayTrack}
                        currentTrack={currentTrack}
                        isPlaying={isPlaying}
                        isShuffle={isShuffle}
                    />
                </div>
                {!isLibraryCollapsed && (
                    <div onMouseDown={startResizingLeft} className="w-2 cursor-col-resize hover:bg-gray-600/30 transition z-20 flex-shrink-0 -ml-1 opacity-0 hover:opacity-100"></div>
                )}
            </>
        )}

        {!isFullScreen && (
            <div className="flex-1 h-full min-w-0 rounded-lg overflow-hidden mx-1 bg-[#121212]">
                <MainContent 
                    selectedPlaylist={selectedPlaylist}
                    onPlaylistSelect={setSelectedPlaylist}
                    onPlayTrack={handlePlayTrack} 
                    currentTrack={currentTrack}
                    isPlaying={isPlaying} 
                    isShuffle={isShuffle} 
                    onToggleShuffle={() => setIsShuffle(!isShuffle)}
                />
            </div>
        )}

        {showRightSidebar && (
            <>
                {!isRightCollapsed && !isFullScreen && (
                    <div onMouseDown={startResizingRight} className="w-2 cursor-col-resize hover:bg-gray-600/30 transition z-20 flex-shrink-0 -mr-1 opacity-0 hover:opacity-100"></div>
                )}
                
                <div style={{ width: isFullScreen ? '100%' : (isRightCollapsed ? '32px' : `${rightWidth}px`) }} className={`h-full flex-shrink-0 rounded-lg overflow-hidden ml-1 transition-all duration-300 ${isFullScreen ? 'flex-1' : ''}`}>
                    {isRightCollapsed ? (
                        /* ESTADO COLAPSADO (Barra Fina) */
                        <div onClick={() => setIsRightCollapsed(false)} className="w-full h-full bg-[#121212] border-l border-[#282828] cursor-pointer flex flex-col items-center justify-center group relative overflow-hidden">
                            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-300"></div>
                            <div className="absolute left-0 h-8 w-1 bg-green-500 rounded-r-full transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center"></div>
                            <ChevronLeft size={16} className="text-[#b3b3b3] group-hover:text-white group-hover:scale-125 transition-all duration-300" />
                        </div>
                    ) : (
                        /* ESTADO ABERTO (Pode ser Detalhes ou Friends) */
                        (activeView === 'details' && currentTrack) ? (
                            <ProjectDetails 
                                currentTrack={currentTrack} 
                                isFullScreen={isFullScreen} 
                                onToggleFullScreen={() => setIsFullScreen(!isFullScreen)} 
                                onCollapse={() => setIsRightCollapsed(true)} 
                            />
                        ) : (
                            <RightSidebar onClose={handleCloseFriends} /> 
                        )
                    )}
                </div>
            </>
        )}
      </div>

      <Player
        currentTrack={currentTrack}
        isShuffle={isShuffle}
        onToggleShuffle={() => setIsShuffle(!isShuffle)}
        isPlaying={isPlaying}
        onPlayPause={togglePlayPause}
        onNext={handleNext}
        onPrev={handlePrev}
        currentTime={currentTime}
        duration={duration}
        onSeek={handleSeek}
        volume={volume}
        onVolumeChange={setVolume}
      />
    </div>
  );
}

export default App;