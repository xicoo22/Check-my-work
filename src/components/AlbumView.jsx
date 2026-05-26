import React, { useState, useRef, useEffect } from 'react';
import { Clock, Play, Pause, ArrowLeft, ArrowDownCircle, MoreHorizontal, Search, List, Shuffle, Disc } from 'lucide-react';

import UniTimeline from './UniTimeline';
import GalleryCarousel from './GalleryCarousel';
import BESTTimeline from './BESTTimeline';
import EditorialGallery from './EditorialGallery';
import EqAnimation from './EqAnimation';

import { playlists } from '../data';

const getRandomTrack = (tracks) => {
    if (!tracks || tracks.length === 0) return null;
    return tracks[Math.floor(Math.random() * tracks.length)];
};

// Title size derived from character count.
const sizeForLength = (len) => {
    if (len <= 6)  return 136;
    if (len <= 9)  return 112;
    if (len <= 12) return 96;
    if (len <= 16) return 80;
    if (len <= 20) return 64;
    return 56;
};

const FitTitle = ({ children, className = '' }) => {
    const text = typeof children === 'string' ? children : String(children ?? '');
    const size = sizeForLength(text.length);
    return (
        <h1
            className={className}
            style={{ fontSize: size + 'px', whiteSpace: 'nowrap', lineHeight: 0.95 }}
        >
            {children}
        </h1>
    );
};

const AlbumView = ({ playlist, onPlayTrack, currentTrack, isPlaying, onBack, isShuffle, onToggleShuffle, hideHeader = false, onPlaylistSelect }) => {
  const [isExiting, setIsExiting] = useState(false);
  const scrollContainerRef = useRef(null);
  const headerRef = useRef(null);
  const headerOpacityRef = useRef(0);

  // Reset header and scroll when switching playlists (e.g. from sidebar)
  useEffect(() => {
    headerOpacityRef.current = 0;
    if (headerRef.current) {
      headerRef.current.style.opacity = '0';
      headerRef.current.style.pointerEvents = 'none';
    }
    if (scrollContainerRef.current) scrollContainerRef.current.scrollTop = 0;
  }, [playlist?.id]);

  if (!playlist) return null;

  const tracks = playlist.tracks || playlist.songs || [];
  const extraContent = playlist.extraContent;

  const handleScroll = (e) => {
    const scrollTop = e.currentTarget.scrollTop;
    
    // Calculate opacity: 0 before 300px, 1 after 360px
    const startFade = 300;
    const endFade = 360;
    
    let newOpacity = 0;
    if (scrollTop > startFade) {
        newOpacity = Math.min(1, (scrollTop - startFade) / (endFade - startFade));
    }
    
    headerOpacityRef.current = newOpacity;
    if (headerRef.current) {
      headerRef.current.style.opacity = String(newOpacity);
      headerRef.current.style.pointerEvents = newOpacity > 0.5 ? 'auto' : 'none';
    }
  };

  const isEditorialGallery = extraContent?.type === 'editorial-gallery';

  const handleTrackClick = (track) => {
    onPlayTrack(track, playlist);
    if (isEditorialGallery) {
      const scrollToSeries = () => {
        const container = scrollContainerRef.current;
        const el = container?.querySelector(`#series-${track.id}`);
        if (el && container) {
          const offsetTop = el.offsetTop - 100;
          container.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
      };
      requestAnimationFrame(() => requestAnimationFrame(scrollToSeries));
    }
  };

  const handlePlayLogic = () => {
    const isThisPlaylistContext = currentTrack?.playlistContext?.id === playlist.id;
    
    if (isThisPlaylistContext && currentTrack) {
        onPlayTrack(currentTrack, playlist);
        return;
    }

    if (tracks.length > 0) {
      if (isShuffle) {
        const track = getRandomTrack(tracks);
        if (track) onPlayTrack(track, playlist);
      } else {
        onPlayTrack(tracks[0], playlist);
      }
    }
  };

  const isCurrentContext = currentTrack?.playlistContext?.id === playlist.id;
  const isPlayingHere = isCurrentContext && isPlaying;

  const handleNextAlbum = () => {
      if (!onPlaylistSelect || isExiting) return;
      setIsExiting(true);
      // Kill the header immediately so it never shows on the next album
      headerOpacityRef.current = 0;
      if (headerRef.current) {
        headerRef.current.style.opacity = '0';
        headerRef.current.style.pointerEvents = 'none';
      }
      
      // Let the exit animation play, then swap the album
      setTimeout(() => {
          // Scroll to top BEFORE swapping so the new album starts at 0
          if (scrollContainerRef.current) {
              scrollContainerRef.current.scrollTop = 0;
          }
          const currentIndex = playlists.findIndex(p => p.id === playlist.id);
          const nextIndex = (currentIndex + 1) % playlists.length;
          onPlaylistSelect(playlists[nextIndex]);
          setIsExiting(false);
      }, 500);
  };

  const renderAlbumExtras = () => {
      if (!extraContent) return null;
      switch(extraContent.type) {
          case 'timeline': return <UniTimeline data={extraContent} onNext={handleNextAlbum} />;
          case 'best-timeline': return <BESTTimeline data={extraContent} />;
          case 'gallery': return <GalleryCarousel data={extraContent} />;
          case 'editorial-gallery': return <EditorialGallery data={extraContent} />;
          default: return null;
      }
  }

  return (
    <div className={`flex flex-col bg-[#121212] relative ${hideHeader ? 'min-h-full' : 'h-full overflow-hidden'}`}>
      
      {/* Album transition animations */}
      <style>{`
        @keyframes album-exit {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-20px); }
        }
        @keyframes album-enter {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .album-exit-active {
          animation: album-exit 0.5s cubic-bezier(0.4, 0, 1, 1) forwards;
          pointer-events: none;
          will-change: opacity, transform;
        }
        .album-enter-active {
          animation: album-enter 0.45s cubic-bezier(0, 0, 0.2, 1) forwards;
          will-change: opacity, transform;
        }
      `}</style>

      <div key={playlist.id} className={`flex-1 flex flex-col min-h-0 ${isExiting ? 'album-exit-active' : 'album-enter-active'}`}>
      
      {/* --- 1. FIXED TOP HEADER --- */}
      {!hideHeader && (
          <div 
            ref={headerRef}
            className={`absolute top-0 left-0 right-0 h-[64px] z-50 flex items-center px-6 gap-4 border-b border-[#ffffff1a] transition-opacity duration-200 ease-out pointer-events-none bg-gradient-to-r ${playlist.coverColor || 'from-[#121212] to-black'}`}
            style={{ opacity: 0 }}
          >
             <button
                onClick={handlePlayLogic}
                aria-label={isPlayingHere ? 'Pause' : 'Play'}
                className="w-12 h-12 bg-[#1ed760] rounded-full flex items-center justify-center hover:scale-105 transition shadow-md shrink-0"
                style={{ transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
             >
                {isPlayingHere ? <Pause size={22} fill="black" className="text-black" /> : <Play size={22} fill="black" className="ml-1 text-black" />}
             </button>
             <h1 className="text-xl font-bold text-white truncate">
                 {playlist.title}
             </h1>
          </div>
      )}

      {/* --- 2. SCROLLABLE AREA --- */}
      <div 
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className={`flex-1 relative z-10 ${hideHeader ? '' : 'overflow-y-auto no-scrollbar'}`}
      >
        
        {/* BACKGROUND GRADIENT — Spotify-style: color blob fading into dark */}
        {!hideHeader && (
            <>
                <div className={`absolute top-0 left-0 w-full h-[420px] bg-gradient-to-b ${playlist.coverColor || 'from-gray-700'} to-transparent pointer-events-none -z-10`}></div>
                <div className="absolute top-[280px] left-0 w-full h-[420px] bg-gradient-to-b from-transparent to-[#121212] pointer-events-none -z-10"></div>
            </>
        )}

        {/* HERO SECTION */}
        {!hideHeader && (
            <div className="flex flex-col md:flex-row items-end gap-6 p-6 pt-20 md:p-8 relative">
                <button onClick={onBack} className="absolute top-4 left-4 bg-black/40 p-2 rounded-full text-white hover:bg-black/60 md:hidden z-50">
                    <ArrowLeft size={20} />
                </button>

                {/* --- IMAGE / ICON LOGIC --- */}
                <div className="w-[180px] h-[180px] md:w-[232px] md:h-[232px] shadow-[0_4px_60px_rgba(0,0,0,0.5)] rounded-sm bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center shrink-0 overflow-hidden">
                    {playlist.imageUrl ? (
                        <img 
                            src={playlist.imageUrl} 
                            alt={playlist.title} 
                            className="w-full h-full object-cover shadow-sm" 
                        />
                    ) : (
                        playlist.icon && <playlist.icon size={80} className="text-white opacity-80 shadow-sm" />
                    )}
                </div>

                <div className="flex flex-col gap-2 w-full min-w-0 overflow-hidden text-white">
                    <span className="text-sm font-normal text-white">Public Playlist</span>
                    <FitTitle className="font-black tracking-tight text-white">
                        {playlist.title || playlist.name}
                    </FitTitle>
                    <p className="text-[#ffffffb3] font-normal text-xs line-clamp-2">{playlist.description}</p>
                    <div className="flex items-center gap-1 text-sm font-medium">
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-[10px] text-black font-bold mr-1">F</div>
                        <span className="font-bold hover:underline cursor-pointer">Made for FAndrade</span>
                        <span className="text-[#ffffffb3]">•</span>
                        <span className="text-[#ffffffb3]">
                            {extraContent?.type === 'editorial-gallery'
                                ? `${extraContent.series?.reduce((a, s) => a + s.photos.length, 0) || 0} frames, ${extraContent.series?.length || 0} series`
                                : `${tracks.length} projects, 2021-2024`}
                        </span>
                    </div>
                </div>
            </div>
        )}

        {/* ACTION BAR */}
        <div className={`px-6 md:px-8 py-4 flex items-center justify-between relative z-30 ${hideHeader ? 'bg-[#121212]' : ''}`}>
            <div className="flex items-center gap-6">
                <button
                    onClick={handlePlayLogic}
                    aria-label={isPlayingHere ? 'Pause' : 'Play'}
                    className="w-14 h-14 bg-[#1ed760] rounded-full flex items-center justify-center hover:scale-105 hover:bg-[#1fdf64] transition shadow-md translate-y-0"
                >
                    {isPlayingHere ? (
                        <Pause size={24} fill="black" className="text-black" />
                    ) : (
                        <Play size={24} fill="black" className="ml-1 text-black" />
                    )}
                </button>
                <div className="flex items-center gap-5 text-[#b3b3b3]">
                    <button
                        onClick={onToggleShuffle}
                        aria-label="Shuffle"
                        aria-pressed={isShuffle}
                        className={`cursor-pointer transition hover:text-white ${isShuffle ? 'text-green-500 hover:text-green-400' : 'text-[#b3b3b3]'}`}
                    >
                        <Shuffle size={24} />
                    </button>
                    <button aria-label="Download" className="hover:text-white cursor-pointer transition"><ArrowDownCircle size={24} /></button>
                    <button aria-label="More options" className="hover:text-white cursor-pointer transition"><MoreHorizontal size={32} /></button>
                </div>
            </div>
            <div className="hidden md:flex items-center gap-4 text-[#b3b3b3]">
                <Search size={18} className="hover:text-white cursor-pointer transition" />
                <div className="flex items-center gap-1 hover:text-white cursor-pointer transition text-sm font-medium">
                    <span>Custom order</span><List size={16} />
                </div>
            </div>
        </div>

        {/* MAIN CONTENT CONTAINER */}
        <div className="px-4 md:px-8 pb-12 bg-[#121212]">
            
            {/* === TRACKLIST WRAPPER === */}
            {tracks.length > 0 && (
            <div className="relative mb-8">
                <div className={`grid grid-cols-[24px_1fr_auto] md:grid-cols-[24px_4fr_3fr_minmax(60px,auto)] gap-4 text-[#b3b3b3] text-sm border-b border-[#ffffff1a] py-2 mb-4 px-4 sticky ${hideHeader ? 'top-[88px]' : 'top-[64px]'} bg-[#121212] z-40 group shadow-sm`}>
                    <span className="text-center text-base">#</span>
                    <span className="text-xs font-medium uppercase tracking-wider flex items-center">Title</span>
                    <span className="text-xs font-medium uppercase tracking-wider flex items-center">Album</span>
                    <span className="text-xs font-medium uppercase tracking-wider flex items-center"><Clock size={16} /></span>
                </div>

                <div className="flex flex-col">
                    {tracks.map((track, index) => {
                        const isCurrent = currentTrack?.id === track.id;
                        const isRowPlaying = isCurrent && isPlaying;

                        return (
                            <div 
                                key={track.id} 
                                onClick={() => handleTrackClick(track)}
                                className={`group grid grid-cols-[24px_1fr_auto] md:grid-cols-[24px_4fr_3fr_minmax(60px,auto)] gap-4 items-center py-2 px-4 rounded-md hover:bg-[#ffffff1a] transition cursor-pointer`}
                            >
                                <div className="flex items-center justify-center w-full relative h-4 text-[#b3b3b3] font-medium text-base rounded-sm">
                                    <span className={`group-hover:opacity-0 ${isCurrent ? 'text-[#1ed760]' : ''}`}>
                                        {isRowPlaying ? <EqAnimation /> : index + 1}
                                    </span>
                                    
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        {isRowPlaying ? (
                                            <Pause size={14} fill="white" className="text-white" />
                                        ) : (
                                            <Play size={14} fill="white" className="text-white" />
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 min-w-0 ">
                                    <div className="w-10 h-10 bg-[#282828] flex items-center justify-center rounded-[4px] shrink-0 text-[#b3b3b3]">
                                    {track.image ? <img src={track.image} alt="" className="w-full h-full object-cover rounded-[4px]" /> : <Disc size={20} />}
                                    </div>
                                    <div className="flex flex-col justify-center truncate pr-4">
                                        <span className={`text-base font-medium truncate mb-0.5 ${isCurrent ? 'text-[#1ed760]' : 'text-white'}`}>{track.title}</span>
                                        <span className="text-sm text-[#b3b3b3] group-hover:text-white transition truncate">{track.artist}</span>
                                    </div>
                                </div>
                                <div className="hidden md:block text-sm text-[#b3b3b3] group-hover:text-white transition truncate pr-4 font-medium">{track.description}</div>
                                <div className="flex justify-end text-sm text-[#b3b3b3] font-medium tabular-nums pr-8">{track.duration || track.time}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
            )}

            {/* === CUSTOM EXTRAS (Centered & Constrained) === */}
            {/* This div applies the full-width border first */}
            <div className="border-t border-[#ffffff1a] pt-8 mt-8">
                {/* This inner div constrains the content to the middle */}
                <div className="max-w-5xl mx-auto w-full">
                    {renderAlbumExtras()}
                </div>
            </div>
            
            {/* FOOTER */}
            <div className="mt-16 mb-24 pt-8 border-t border-[#ffffff1a] flex flex-col gap-2 opacity-80 hover:opacity-100 transition">
                <h3 className="text-white font-bold text-lg">You reached the end of the record.</h3>
                <p className="text-[#b3b3b3] text-sm max-w-lg">Every line of code represents a lesson learned. Thanks for scrolling.</p>
                <div className="flex items-center gap-4 mt-6"><div className="text-[11px] text-[#b3b3b3] font-medium uppercase tracking-widest">© 2026 Francisco Andrade</div></div>
            </div>
        </div>
      </div>
      </div>{/* end animation wrapper */}
    </div>
  );
};
export default AlbumView;