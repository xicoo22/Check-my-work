import React, { useEffect, useState, useRef } from 'react';
import { Clock, MapPin, GraduationCap, Award, ArrowRight, CheckCircle2, Play, Briefcase } from 'lucide-react';

const TimelineItem = ({ event, isLast }) => {
    const itemRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.5, rootMargin: "0px 0px -100px 0px" }
        );

        if (itemRef.current) observer.observe(itemRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={itemRef} className="relative pl-8 pb-12 group">
            {!isLast && <div className="absolute left-[11px] top-8 bottom-0 w-[2px] bg-[#333]"></div>}
            
            {!isLast && (
                <div 
                    className="absolute left-[11px] top-8 w-[2px] bg-green-500 transition-all duration-1000 ease-in-out origin-top"
                    style={{ height: isVisible ? '100%' : '0%' }}
                ></div>
            )}

            <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 transition-all duration-500 z-10 flex items-center justify-center ${isVisible ? 'border-green-500 bg-[#121212] scale-110' : 'border-[#333] bg-[#121212] scale-100'}`}>
                <div className={`w-2 h-2 rounded-full bg-green-500 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}></div>
            </div>

            <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                <div className="flex items-center gap-3 mb-1">
                    <span className={`text-2xl font-bold transition-colors duration-500 ${isVisible ? 'text-green-500' : 'text-gray-600'}`}>{event.year}</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#b3b3b3] bg-[#2a2a2a] px-2 py-0.5 rounded-sm">{event.semester}</span>
                </div>
                <h3 className="text-white text-xl font-bold mb-2 group-hover:text-green-400 transition-colors cursor-default">{event.title}</h3>
                <p className="text-[#a7a7a7] text-sm leading-relaxed max-w-xl mb-3">{event.desc}</p>
                <div className="flex flex-wrap gap-2">
                    {event.stack.map((tech, i) => (
                        <span key={i} className="text-[10px] font-bold text-[#b3b3b3] border border-[#333] px-2 py-1 rounded-full hover:border-white hover:text-white transition cursor-default">{tech}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Added onNext prop to handle the navigation
const UniTimeline = ({ data, onNext }) => {
  const [hasReachedEnd, setHasReachedEnd] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) setHasReachedEnd(true);
        },
        { threshold: 0.6 }
    );

    if (endRef.current) observer.observe(endRef.current);
    return () => observer.disconnect();
  }, []);

  const handleNextClick = () => {
      if (isClicked) return;
      setIsClicked(true);
      
      // Wait 1 second to let the user enjoy the checkmark animation, then navigate
      setTimeout(() => {
          if (onNext) {
              onNext();
          } else {
              console.log("Navigating to next section...");
              // Fallback reset if no prop is provided
              setIsClicked(false); 
          }
      }, 1000);
  };

  if (!data) return null;

  return (
    <div className="mt-8 px-0 md:px-4">
      <style>{`
        /* 1. Entrance Fill */
        @keyframes width-fill {
          0% { width: 0%; }
          100% { width: 100%; }
        }

        /* 2. Shimmer Loop */
        @keyframes shimmer-move {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .animate-bar-entrance {
            animation: width-fill 2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .shimmer-effect {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.6) 50%, transparent 100%);
            animation: shimmer-move 4s infinite ease-in-out;
            animation-delay: 2s; 
        }

        /* 3. Stronger Invitation Pulse for Button */
        @keyframes strong-pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 rgba(34,197,94,0); }
          50% { transform: scale(1.08); box-shadow: 0 0 25px rgba(34,197,94,0.5); }
        }
        
        .play-btn-pulse:not(.clicked-state) {
            animation: strong-pulse 2.5s infinite ease-in-out;
        }

        /* 4. Subtle Border Pulse for the Card */
        @keyframes border-pulse {
          0%, 100% { border-color: #333; }
          50% { border-color: rgba(34,197,94,0.4); }
        }

        .card-border-pulse:not(:hover) {
            animation: border-pulse 2.5s infinite ease-in-out;
        }

        .ambient-glow {
            background: radial-gradient(800px circle at 100px 100px, rgba(29, 185, 84, 0.08), transparent 40%);
        }
      `}</style>

      {/* Hero Header */}
      <div className="relative w-full h-[300px] rounded-xl overflow-hidden mb-12 group border border-white/5">
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-black/20 to-transparent z-10"></div>
        <img src={data.heroImage} alt={data.university} className="w-full h-full object-cover transform group-hover:scale-105 transition duration-1000 ease-in-out opacity-80"/>
        <div className="absolute bottom-6 left-6 z-20">
            <div className="bg-green-500 text-black text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest inline-block mb-2">Education</div>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-1">{data.university}</h2>
            <div className="flex items-center gap-2 text-gray-300 text-sm font-medium">
                <MapPin size={14} className="text-green-500"/> <span>{data.location}</span>
                <span className="text-gray-600">•</span>
                <span className="text-white">{data.degree}</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12">
          {/* Main Timeline Column */}
          <div>
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2 sticky top-[64px] bg-[#121212] py-4 z-20 border-b border-[#333]">
                <Clock size={20} className="text-green-500"/> Timeline of Events
            </h3>
            
            <div className="pl-2">
                {data.events.map((event, index) => (
                    <TimelineItem 
                        key={index} 
                        event={event} 
                        isLast={index === data.events.length - 1} 
                    />
                ))}
            </div>
            
            {/* --- END OF LIST & INTERACTIVE CARD --- */}
            <div ref={endRef} className="pl-2 relative mt-2 pb-12 cursor-default">
                 <div className="absolute left-[11px] -top-6 h-6 w-[2px] bg-[#333]"></div>
                 
                 <div className={`flex items-center gap-4 transition-all duration-700 ${hasReachedEnd ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                     <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors duration-500 ${hasReachedEnd ? 'border-green-500 bg-green-500/10' : 'border-[#333]'}`}>
                        <CheckCircle2 size={14} className={`text-green-500 ${hasReachedEnd ? 'opacity-100' : 'opacity-0'}`} />
                     </div>
                     <span className={`text-xs font-bold uppercase tracking-widest transition-colors duration-500 ${hasReachedEnd ? 'text-[#555]' : 'text-[#333]'}`}>
                        Section Complete
                     </span>
                 </div>

                 {/* NEXT CARD CONTAINER */}
                 <div className={`mt-8 transition-all duration-1000 delay-300 ease-out transform ${hasReachedEnd ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                     <button 
                        onClick={handleNextClick}
                        className={`group/card relative w-full md:w-[90%] bg-[#181818] rounded-2xl overflow-hidden text-left border transition-all duration-500 cubic-bezier(0.22, 1, 0.36, 1)
                            ${isClicked 
                                ? 'scale-[0.98] border-green-500/40 shadow-[0_0_40px_rgba(34,197,94,0.15)]' 
                                : `scale-100 hover:border-[#555] hover:scale-[1.02] hover:shadow-2xl ${hasReachedEnd ? 'card-border-pulse' : 'border-[#333]'}` 
                            }
                        `}
                     >
                        
                        <div className={`absolute inset-0 bg-green-500/5 transition-opacity duration-700 ${isClicked ? 'opacity-100' : 'opacity-0'}`}></div>
                        <div className={`absolute inset-0 ambient-glow transition-opacity duration-1000 ${isClicked ? 'opacity-100' : 'opacity-50 group-hover/card:opacity-100'}`}></div>

                        <div className="relative z-10 p-5 flex items-center gap-6">
                            
                            <div className={`relative w-16 h-16 rounded-lg bg-[#222] flex items-center justify-center shadow-2xl transition-all duration-500 ease-out border border-white/5 ${isClicked ? 'scale-95' : 'group-hover/card:scale-105'}`}>
                                <Briefcase size={28} className="text-[#eee]" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`w-1.5 h-1.5 rounded-full bg-green-500 transition-all duration-500 ${isClicked ? 'shadow-[0_0_15px_rgba(34,197,94,1)] scale-150' : 'shadow-[0_0_5px_rgba(34,197,94,0.5)]'}`}></span>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#888] group-hover/card:text-green-500 transition-colors">
                                        {isClicked ? 'Navigating...' : 'Up Next'}
                                    </span>
                                </div>
                                <h4 className="text-white text-xl font-bold truncate pr-4">Professional Experience</h4>
                                <p className={`text-xs mt-1 truncate transition-colors duration-300 ${isClicked ? 'text-green-400' : 'text-[#666] group-hover/card:text-[#999]'}`}>
                                    {isClicked ? 'Taking you there' : 'Ready to start'}
                                </p>
                            </div>

                            <div className="pr-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all duration-500
                                    ${isClicked 
                                        ? 'bg-transparent border border-green-500 text-green-500 scale-95 rotate-360 clicked-state' 
                                        : 'bg-white text-black group-hover/card:bg-green-500 group-hover/card:scale-110 play-btn-pulse' 
                                    }
                                `}>
                                    {isClicked ? (
                                        <CheckCircle2 size={20} className="animate-in zoom-in duration-300"/>
                                    ) : (
                                        // Removed the translation from the Play icon to keep it totally stationary
                                        <Play size={18} fill="currentColor" className="ml-0.5"/>
                                    )}
                                </div>
                            </div>

                        </div>

                        {/* --- THE INFINITE SHIMMER LINE --- */}
                        <div className="absolute bottom-0 left-0 h-[3px] bg-[#333] w-full overflow-hidden">
                             <div className={`relative h-full transition-colors duration-500 ${isClicked ? 'bg-green-400 shadow-[0_0_15px_rgba(34,197,94,0.8)]' : 'bg-green-500'} ${hasReachedEnd ? 'animate-bar-entrance' : 'w-0'}`}>
                                <div className={`shimmer-effect ${isClicked ? 'opacity-0' : 'opacity-100'}`}></div>
                             </div>
                        </div>

                     </button>
                 </div>

            </div>

          </div>

          <div className="hidden lg:block">
            <div className={`sticky top-[88px] transition-all duration-1000 ${hasReachedEnd ? 'opacity-40 grayscale-[100%] hover:opacity-100 hover:grayscale-0' : 'opacity-100'}`}>
                
                <div className="bg-[#181818] p-6 rounded-lg border border-[#333] hover:border-[#555] transition duration-300">
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2"><Award size={16} className="text-yellow-500"/> Key Achievements</h4>
                    <ul className="space-y-4 mb-8">
                        {data.stats.map((stat, i) => (
                            <li key={i} className="flex gap-3 items-start">
                                <div className="mt-1 min-w-[4px] h-[4px] bg-gray-500 rounded-full"></div>
                                <p className="text-sm text-[#b3b3b3]"><strong className="text-white">{stat.label}</strong> {stat.desc}</p>
                            </li>
                        ))}
                    </ul>
                    
                    <button className="group relative w-full h-[52px] rounded-full overflow-hidden border border-[#333] hover:border-transparent transition-colors duration-300">
                        <div className="absolute inset-0 bg-[#1ed760] translate-y-full group-hover:translate-y-0 transition-transform duration-500 cubic-bezier(0.22, 1, 0.36, 1)"></div>
                        <div className="relative z-10 w-full h-full flex items-center justify-center gap-2">
                            <span className="font-bold text-xs uppercase tracking-[0.2em] text-[#777] group-hover:text-black transition-colors duration-300">
                                View Full Resume
                            </span>
                            <ArrowRight size={16} strokeWidth={2.5} className="text-[#777] group-hover:text-black group-hover:rotate-[-45deg] transition-all duration-300"/>
                        </div>
                    </button>
                    
                </div>
            </div>
          </div>
      </div>
    </div>
  );
};

export default UniTimeline;