import React, { useEffect, useState, useRef } from 'react';
import { Clock, MapPin, GraduationCap, Award } from 'lucide-react';

const TimelineItem = ({ event, isLast }) => {
    const itemRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.5, rootMargin: "0px 0px -100px 0px" }
        );

        if (itemRef.current) observer.observe(itemRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={itemRef} className="relative pl-8 pb-12 group">
            {!isLast && <div className="absolute left-[11px] top-8 bottom-0 w-[2px] bg-[#333]"></div>}
            
            {/* Dynamic Green Line */}
            {!isLast && (
                <div 
                    className="absolute left-[11px] top-8 w-[2px] bg-green-500 transition-all duration-1000 ease-in-out origin-top"
                    style={{ height: isVisible ? '100%' : '0%' }}
                ></div>
            )}

            {/* Dot */}
            <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 transition-all duration-500 z-10 flex items-center justify-center ${isVisible ? 'border-green-500 bg-[#121212] scale-110' : 'border-[#333] bg-[#121212] scale-100'}`}>
                <div className={`w-2 h-2 rounded-full bg-green-500 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}></div>
            </div>

            {/* Content */}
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

const UniTimeline = ({ data }) => {
  if (!data) return null;

  return (
    <div className="mt-8 px-0 md:px-4">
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
            
            <div className="pl-2 relative mt-4 opacity-50 hover:opacity-100 transition duration-500 cursor-pointer group">
                 <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-[#333] group-hover:bg-white flex items-center justify-center transition-colors">
                    <GraduationCap size={14} className="text-white group-hover:text-black" />
                 </div>
                 <div className="pl-10 pt-0.5">
                    <h4 className="text-white font-bold text-lg">Bachelor's Degree Completed</h4>
                    <p className="text-xs text-[#777]">Loading Master's Degree...</p>
                 </div>
            </div>
          </div>

          {/* Sticky Stats Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-[88px] bg-[#181818] p-6 rounded-lg border border-[#333] hover:border-[#555] transition duration-300">
                <h4 className="text-white font-bold mb-4 flex items-center gap-2"><Award size={16} className="text-yellow-500"/> Key Achievements</h4>
                <ul className="space-y-4">
                    {data.stats.map((stat, i) => (
                        <li key={i} className="flex gap-3 items-start">
                            <div className="mt-1 min-w-[4px] h-[4px] bg-gray-500 rounded-full"></div>
                            <p className="text-sm text-[#b3b3b3]"><strong className="text-white">{stat.label}</strong> {stat.desc}</p>
                        </li>
                    ))}
                </ul>
                <button className="w-full mt-6 py-3 rounded-full border border-white/20 text-white font-bold text-xs hover:bg-green-500 hover:text-black transition uppercase tracking-widest">
                    View Full Resume
                </button>
            </div>
          </div>
      </div>
    </div>
  );
};

export default UniTimeline;