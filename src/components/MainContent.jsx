import { useState } from 'react';
import { createPortal } from 'react-dom';
import AlbumView from './AlbumView';
import { playlists, tourDates, stories } from '../data';
import { Play, Pause, CheckCircle2, X, Linkedin, Instagram, Mail, ChevronRight } from 'lucide-react';

const SOCIALS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Francisco Teles Andrade',
    href: 'https://www.linkedin.com/in/francisco-teles-andrade-03bbb73a9/',
    icon: Linkedin,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@xico_andrades',
    href: 'https://www.instagram.com/xico_andrades/?utm_source=ig_web_button_share_sheet',
    icon: Instagram,
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'franciscotelesandrade@gmail.com',
    href: 'mailto:franciscotelesandrade@gmail.com',
    icon: Mail,
  },
];

const SocialsModal = ({ onClose, isExiting }) => createPortal(
  <div
    className="fixed inset-0 z-[200] flex items-center justify-center"
    role="dialog"
    aria-modal="true"
    aria-label="Connect with Francisco Andrade"
    onClick={onClose}
  >
    {/* Backdrop */}
    <div className={`absolute inset-0 bg-black/65 backdrop-blur-sm ${isExiting ? 'modal-backdrop-out' : 'modal-backdrop-in'}`} />

    {/* Panel */}
    <div
      className={`relative z-10 bg-[#181818] rounded-xl w-[320px] shadow-2xl overflow-hidden ${isExiting ? 'modal-panel-out' : 'modal-panel-in'}`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div>
          <p className="text-[10px] font-bold tracking-widest text-[#6a6a6a] uppercase mb-0.5">Connect with me</p>
          <h2 className="text-white font-bold text-base leading-tight">Francisco Andrade</h2>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="text-[#6a6a6a] hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/8"
        >
          <X size={18} />
        </button>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#ffffff0f] mx-0" />

      {/* Social links */}
      <div className="flex flex-col py-2">
        {SOCIALS.map(({ id, label, handle, href, icon: Icon }) => (
          <a
            key={id}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 px-5 py-3.5 hover:bg-[#242424] transition-colors duration-150 group border-l-2 border-transparent hover:border-[#1ed760]"
          >
            <Icon size={18} className="text-[#6a6a6a] group-hover:text-white transition-colors shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-white font-medium text-sm block">{label}</span>
              <span className="text-[#6a6a6a] text-xs truncate block">{handle}</span>
            </div>
            <ChevronRight size={14} className="text-[#3a3a3a] group-hover:text-[#6a6a6a] transition-colors shrink-0" />
          </a>
        ))}
      </div>

      {/* Bottom padding */}
      <div className="h-2" />
    </div>
  </div>,
  document.body
);

// --- HELPER FUNCTION ---
const getRandomTrack = (tracks) => {
  if (!tracks || tracks.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * tracks.length);
  return tracks[randomIndex];
};

const HeroSection = ({ onFollowClick }) => (
  <div className="relative w-full h-[380px] bg-gray-800 rounded-lg overflow-hidden mb-6 group shrink-0">
       <div className="absolute inset-0 bg-[url('https://i.pinimg.com/1200x/80/e2/55/80e25548c12db7fe8389da7b8f77ae01.jpg')] bg-cover bg-center transition duration-700 group-hover:scale-105"></div>
       <div className="absolute inset-0 bg-black/40"></div>
       <div className="relative z-10 h-full flex flex-col justify-end p-6 pb-6">
           <div className="flex items-center gap-1.5 mb-2">
               <div className="bg-[#3d91f4] text-white rounded-full p-[2px]"><CheckCircle2 size={14} fill="white" className="text-[#3d91f4]" /></div>
               <span className="text-xs font-bold text-white tracking-wider uppercase drop-shadow-md">Verified Artist</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-2 drop-shadow-xl">Francisco Andrade</h1>
           <p className="text-gray-100 font-medium text-sm md:text-base mb-6 max-w-2xl drop-shadow-lg opacity-90">Creating logic with code and emotion with video. Currently coordinating IT at BEST Lisbon.</p>
           <div className="flex items-center gap-3">
               <button onClick={() => document.getElementById('popular-section')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center gap-2 px-6 py-3 bg-green-500 rounded-full font-bold text-black text-sm hover:scale-105 transition shadow-lg hover:bg-green-400 uppercase tracking-widest"><Play size={18} fill="black" /> Play Showreel</button>
               <button onClick={onFollowClick} className="px-6 py-3 rounded-full border border-white/30 text-white font-bold text-sm hover:border-white hover:bg-white/10 transition uppercase tracking-widest backdrop-blur-sm">Follow</button>
           </div>
       </div>
  </div>
);

const FILTERS = ['All', 'Engineering', 'Video', 'Design'];

const MainContent = ({ selectedPlaylist, onPlaylistSelect, onPlayTrack, currentTrack, isPlaying, isShuffle, onToggleShuffle }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showSocials, setShowSocials] = useState(false);
  const [socialsExiting, setSocialsExiting] = useState(false);

  const openSocials = () => { setSocialsExiting(false); setShowSocials(true); };
  const closeSocials = () => {
    setSocialsExiting(true);
    setTimeout(() => { setShowSocials(false); setSocialsExiting(false); }, 160);
  };

  if (selectedPlaylist) {
    return (
        <AlbumView 
            playlist={selectedPlaylist} 
            onPlayTrack={onPlayTrack} 
            currentTrack={currentTrack} 
            isPlaying={isPlaying} 
            onBack={() => onPlaylistSelect(null)}
            isShuffle={isShuffle}
            onToggleShuffle={onToggleShuffle}
            onPlaylistSelect={onPlaylistSelect}
        />
    );
  }

  const handlePlayCard = (e, album) => {
    e.stopPropagation();

    // 1. Check if this album is ALREADY playing
    const isThisAlbumPlaying = currentTrack?.playlistContext?.id === album.id;
    
    // If same album and currently has track, let App.jsx toggle play/pause
    if (isThisAlbumPlaying && currentTrack) {
        onPlayTrack(currentTrack, album);
        return;
    }

    // New album or not playing
    const tracks = album.tracks || album.songs || [];
    if (tracks.length === 0) return;

    if (isShuffle) {
        const randomTrack = getRandomTrack(tracks);
        if (randomTrack) onPlayTrack(randomTrack, album);
    } else {
        onPlayTrack(tracks[0], album);
    }
  };

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#121212] relative rounded-lg">
        {showSocials && <SocialsModal onClose={closeSocials} isExiting={socialsExiting} />}
        <div className="px-6 py-6 pb-24 bg-[#121212]">
            <HeroSection onFollowClick={openSocials} />
            <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar" role="group" aria-label="Filter by category">
                {FILTERS.map(tag => (
                   <button
                     key={tag}
                     onClick={() => setActiveFilter(tag)}
                     aria-pressed={activeFilter === tag}
                     className={`px-4 py-1.5 rounded-full text-sm font-bold transition shrink-0 ${activeFilter === tag ? 'bg-white text-black hover:bg-gray-200' : 'bg-[#2a2a2a] text-white hover:bg-[#3a3a3a]'}`}
                   >
                     {tag}
                   </button>
                ))}
            </div>

            <div id="popular-section" className="mb-10">
                <h2 className="text-xl font-bold text-white mb-4 tracking-tight hover:underline cursor-pointer">Popular Releases</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    {playlists.filter(album => activeFilter === 'All' || album.category === activeFilter).map(album => {
                        // Check if Pause should show on this card
                        const isPlayingThis = isPlaying && currentTrack?.playlistContext?.id === album.id;

                        return (
                            <div 
                                key={album.id} 
                                onClick={() => onPlaylistSelect(album)} 
                                className="bg-[#181818] p-3.5 rounded-md hover:bg-[#282828] transition duration-300 cursor-pointer group"
                            >
                                <div className={`w-full aspect-square bg-gradient-to-br ${album.coverColor} rounded-md mb-3 shadow-lg flex items-center justify-center relative overflow-hidden`}>
                                    
                                    {/* LOGIC UPDATE: Image first, then fallback to Icon */}
                                    {album.imageUrl ? (
                                        <img 
                                            src={album.imageUrl} 
                                            alt={album.title} 
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <album.icon size={48} className="text-white drop-shadow-lg opacity-90" />
                                    )}
                                    
                                    <div 
                                        onClick={(e) => handlePlayCard(e, album)} 
                                        className={`absolute bottom-2 right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-xl translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 z-20 hover:bg-green-400 ${isPlayingThis ? 'opacity-100 translate-y-0' : 'opacity-0 group-hover:opacity-100'}`}
                                    >
                                        {isPlayingThis ? (
                                            <Pause size={20} fill="black" className="text-black" />
                                        ) : (
                                            <Play size={20} fill="black" className="text-black ml-0.5" />
                                        )}
                                    </div>
                                </div>
                                <h3 className="text-white font-bold mb-1 truncate text-[15px]">{album.title}</h3>
                                <p className="text-xs text-[#a7a7a7] line-clamp-2 font-medium">{album.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
            
            {/* --- REST OF THE CONTENT (Tour, Rotation) --- */}
            <div className="mb-10">
                <h2 className="text-xl font-bold text-white mb-4 tracking-tight hover:underline cursor-pointer">On Tour</h2>
                <div className="flex flex-col">
                    {tourDates.map((tour) => (
                        <div key={tour.id} className="group grid grid-cols-[45px_1fr_auto] md:grid-cols-[50px_2fr_1fr_auto] items-center gap-4 px-3 py-2.5 hover:bg-[#2a2a2a] rounded-md transition cursor-pointer border-b border-transparent hover:border-[#333]">
                            <div className="flex flex-col items-center justify-center leading-none"><span className="text-[10px] font-bold text-white mb-0.5 uppercase tracking-wide">{tour.month}</span><span className="text-xl font-bold text-[#b3b3b3] group-hover:text-white transition">{tour.day}</span></div>
                            <div className="flex flex-col justify-center"><span className="text-white font-medium text-sm md:text-base group-hover:underline offset-2">{tour.city}</span><span className="text-[#a7a7a7] text-xs group-hover:text-white transition">{tour.event}</span></div>
                            <div className="hidden md:block text-[#a7a7a7] text-xs font-medium">{tour.description}</div>
                            <div><button className="px-4 py-1 border border-[#555] rounded-full text-[10px] font-bold text-white hover:border-white transition uppercase tracking-widest">RSVP</button></div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-6">
                <h2 className="text-xl font-bold text-white mb-5 tracking-tight hover:underline cursor-pointer">My Rotation</h2>
                <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
                    {stories.map(story => (
                        <div key={story.id} className="flex flex-col items-center gap-2 cursor-pointer group flex-shrink-0">
                            <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${story.img} p-[2px] group-hover:scale-105 transition duration-300 ring-2 ring-offset-2 ring-offset-[#121212] ring-transparent group-hover:ring-green-500`}>
                                <div className="w-full h-full bg-[#1e1e1e] rounded-full flex items-center justify-center border-[3px] border-[#121212]">
                                    <story.icon size={28} className={`${story.isLight ? 'text-gray-800' : 'text-gray-200'}`} />
                                </div>
                            </div>
                            <span className="text-xs font-bold text-[#b3b3b3] group-hover:text-white transition">{story.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};
export default MainContent;