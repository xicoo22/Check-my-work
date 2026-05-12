import React, { useRef, useState } from 'react';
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
    currentTime,
    duration,
    onSeek,
    volume,
    onVolumeChange,
}) => {

  const progressBarRef = useRef(null);
  const isDragging = useRef(false);
  const [isHoveringVolume, setIsHoveringVolume] = useState(false);

  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  const seekFromEvent = (e) => {
      if (!progressBarRef.current || !duration) return;
      const rect = progressBarRef.current.getBoundingClientRect();
      const clickX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      onSeek((clickX / rect.width) * duration);
  };

  const handleBarMouseDown = (e) => {
      if (!duration || !onSeek) return;
      isDragging.current = true;
      seekFromEvent(e);

      const onMouseMove = (e) => { if (isDragging.current) seekFromEvent(e); };
      const onMouseUp = () => {
          isDragging.current = false;
          document.removeEventListener('mousemove', onMouseMove);
          document.removeEventListener('mouseup', onMouseUp);
      };
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
  };

  const volumeGradient = `linear-gradient(to right, ${isHoveringVolume ? '#1ed760' : '#b3b3b3'} ${(volume ?? 0.7) * 100}%, #4d4d4d ${(volume ?? 0.7) * 100}%)`;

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
                <button aria-label="Like" className="text-[#b3b3b3] hover:text-white ml-2 hidden lg:block transition">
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
            aria-label="Shuffle"
            aria-pressed={isShuffle}
            className={`transition ${isShuffle ? 'text-green-500' : 'text-[#b3b3b3] hover:text-white'}`}
          >
            <Shuffle size={16} />
          </button>

          <button onClick={onPrev} aria-label="Previous track" className="text-[#b3b3b3] hover:text-white transition hover:scale-105 active:scale-95">
            <SkipBack size={20} fill="currentColor" />
          </button>

          <button
            onClick={onPlayPause}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition active:scale-95"
          >
            {isPlaying ? (
                <Pause size={16} fill="black" className="text-black" />
            ) : (
                <Play size={16} fill="black" className="text-black ml-0.5" />
            )}
          </button>

          <button onClick={onNext} aria-label="Next track" className="text-[#b3b3b3] hover:text-white transition hover:scale-105 active:scale-95">
            <SkipForward size={20} fill="currentColor" />
          </button>

          <button aria-label="Repeat" className="text-[#b3b3b3] hover:text-white transition">
            <Repeat size={16} />
          </button>
        </div>
        
        {/* PROGRESS BAR */}
        <div className="w-full flex items-center gap-2 text-xs text-[#b3b3b3] tabular-nums">
            <span className="min-w-[40px] text-right">{formatTime(currentTime)}</span>

            <div
                ref={progressBarRef}
                onMouseDown={handleBarMouseDown}
                role="slider"
                aria-label="Seek"
                aria-valuemin={0}
                aria-valuemax={Math.floor(duration) || 0}
                aria-valuenow={Math.floor(currentTime)}
                aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') onSeek(Math.min(currentTime + 5, duration));
                    if (e.key === 'ArrowLeft') onSeek(Math.max(currentTime - 5, 0));
                }}
                className="h-1 flex-1 bg-[#4d4d4d] rounded-full group cursor-pointer relative py-2 bg-clip-content"
            >
                <div
                    style={{ width: `${progressPercent}%` }}
                    className="h-full bg-white group-hover:bg-green-500 rounded-full relative top-0"
                >
                    <div className="hidden group-hover:block absolute right-0 -top-1 w-3 h-3 bg-white rounded-full shadow border border-black/10 transform translate-x-1/2"></div>
                </div>
            </div>

            <span className="min-w-[40px]">{formatTime(duration)}</span>
        </div>
      </div>

      {/* 3. Right side */}
      <div className="flex items-center justify-end gap-3 w-[30%] text-[#b3b3b3]">
        <button aria-label="Lyrics" className="hover:text-white transition"><Mic2 size={16} /></button>
        <button aria-label="Queue" className="hover:text-white transition"><LayoutList size={16} /></button>
        <button aria-label="Connect to a device" className="hover:text-white transition"><Laptop2 size={16} /></button>
        <div
          className="flex items-center gap-2 w-28"
          onMouseEnter={() => setIsHoveringVolume(true)}
          onMouseLeave={() => setIsHoveringVolume(false)}
        >
            <button aria-label="Volume" className="hover:text-white transition shrink-0">
              <Volume2 size={16} />
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume ?? 0.7}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="Volume"
              className="volume-slider flex-1"
              style={{ background: volumeGradient }}
            />
        </div>
      </div>
      
    </div>
  );
};

export default Player;