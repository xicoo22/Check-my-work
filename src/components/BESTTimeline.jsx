import React, { useState, useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';

const BESTTimeline = ({ data }) => {
    const [hoveredWord, setHoveredWord] = useState(null);
    const [mouse,  setMouse]  = useState({ x: 0, y: 0 });
    const [pos,    setPos]    = useState({ x: 0, y: 0 });
    const rafRef = useRef(null);

    useEffect(() => {
        const onMove = (e) => setMouse({ x: e.clientX, y: e.clientY });
        window.addEventListener('mousemove', onMove);
        return () => window.removeEventListener('mousemove', onMove);
    }, []);

    useEffect(() => {
        const tick = () => {
            setPos(prev => ({
                x: prev.x + (mouse.x - prev.x) * 0.12,
                y: prev.y + (mouse.y - prev.y) * 0.12,
            }));
            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafRef.current);
    }, [mouse]);

    if (!data) return null;
    const chapters = data.chapters || [];

    return (
        <>
        {/* ── Floating image ── */}
        <div
            className="fixed pointer-events-none z-[9999]"
            style={{
                left: pos.x + 24,
                top:  pos.y - 120,
                opacity:   hoveredWord ? 1 : 0,
                transform: hoveredWord ? 'scale(1) rotate(-1.5deg)' : 'scale(0.85) rotate(-1.5deg)',
                transition: 'opacity 0.2s ease, transform 0.2s ease',
            }}
        >
            <div className="w-[280px] h-[190px] rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.8)] border border-white/10">
                {hoveredWord && (
                    <img src={hoveredWord.img} alt="" className="w-full h-full object-cover" />
                )}
            </div>
        </div>

        <div className="mt-8 px-0 md:px-4">

            {/* ── Full-width hero banner — always static ── */}
            <div className="relative w-full h-[280px] md:h-[340px] rounded-xl overflow-hidden mb-10 border border-white/5">
                <img
                    src={data.heroImage}
                    alt={data.org}
                    className="w-full h-full object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent" />

                {/* Title overlay */}
                <div className="absolute bottom-6 left-6">
                    <span className="bg-[#1ed760] text-black text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest inline-block mb-2">
                        Student Association
                    </span>
                    <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-none mb-2">
                        {data.org}
                    </h2>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <MapPin size={13} className="text-[#1ed760]" />
                        <span>{data.location}</span>
                        <span className="text-gray-700">•</span>
                        <span className="text-white font-medium">{data.period}</span>
                    </div>
                </div>
            </div>

            {/* ── Editorial role list ── */}
            <div>
                {chapters.map((chapter, ci) => {
                    const words = chapter.role.split(' ');
                    return (
                        <div key={ci} className="border-t border-[#1c1c1c]">
                            <div className="flex items-center justify-between py-7 md:py-9 gap-4">

                                {/* Words — each independently hoverable */}
                                <div className="flex items-baseline gap-3 md:gap-5 flex-wrap min-w-0">
                                    {words.map((word, wi) => {
                                        const img = chapter.wordImgs?.[wi] || data.heroImage;
                                        const isHovered = hoveredWord?.img === img && hoveredWord?.word === `${ci}-${wi}`;
                                        return (
                                            <span
                                                key={wi}
                                                className="font-black uppercase tracking-tight leading-none cursor-default transition-colors duration-150"
                                                style={{
                                                    fontSize: 'clamp(2rem, 6.5vw, 4.5rem)',
                                                    color: hoveredWord?.word === `${ci}-${wi}` ? '#1ed760' : '#ffffff',
                                                }}
                                                onMouseEnter={() => setHoveredWord({ word: `${ci}-${wi}`, img })}
                                                onMouseLeave={() => setHoveredWord(null)}
                                            >
                                                {word}
                                            </span>
                                        );
                                    })}
                                    {chapter.upcoming && (
                                        <span className="shrink-0 inline-flex items-center gap-1.5 self-center text-[9px] font-black text-[#1ed760] border border-[#1ed760]/30 px-2 py-1 rounded-full">
                                            <span className="w-1 h-1 rounded-full bg-[#1ed760] animate-pulse" />
                                            Soon
                                        </span>
                                    )}
                                </div>

                                {/* Year */}
                                <span
                                    className="shrink-0 font-black tabular-nums transition-colors duration-150"
                                    style={{
                                        fontSize: 'clamp(0.9rem, 2.5vw, 1.5rem)',
                                        color: words.some((_, wi) => hoveredWord?.word === `${ci}-${wi}`)
                                            ? '#1ed760'
                                            : '#2a2a2a',
                                    }}
                                >
                                    {chapter.year}
                                </span>
                            </div>
                        </div>
                    );
                })}
                <div className="border-t border-[#1c1c1c]" />
            </div>

            {/* ── Stats ── */}
            <div className="grid grid-cols-4 gap-3 mt-10">
                {data.stats.map((stat, i) => (
                    <div key={i} className="bg-[#181818] rounded-xl p-4 border border-[#ffffff08] text-center">
                        <span className="text-xl font-black text-[#1ed760] tabular-nums block">{stat.value}</span>
                        <span className="text-[#555] text-[10px] font-medium mt-0.5 block">{stat.label}</span>
                    </div>
                ))}
            </div>

            {/* ── Travels ── */}
            {data.travels?.length > 0 && (
                <div className="mt-8">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#444]">On the Road</span>
                        <div className="flex-1 h-px bg-[#222]" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {data.travels.map((trip, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-2 bg-[#181818] border border-[#ffffff08] rounded-full px-4 py-2 hover:border-[#1ed760]/20 transition"
                            >
                                <MapPin size={11} className="text-[#1ed760]" />
                                <span className="text-white text-xs font-bold">{trip.city}</span>
                                <span className="text-[#555] text-[10px]">{trip.country}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </div>
        </>
    );
};

export default BESTTimeline;
