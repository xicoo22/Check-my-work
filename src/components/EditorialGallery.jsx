import React, { useState } from 'react';
import { X } from 'lucide-react';

// Aspect ratios tuned for 3:2 source photos to minimize cropping
const sizeClasses = {
    feature: 'md:col-span-12 aspect-[16/9]',
    wide:    'md:col-span-8  aspect-[3/2]',
    half:    'md:col-span-6  aspect-[3/2]',
    tall:    'md:col-span-4  aspect-[2/3]',
    third:   'md:col-span-4  aspect-[3/2]',
    square:  'md:col-span-6  aspect-square',
};

const EditorialGallery = ({ data }) => {
    const [lightbox, setLightbox] = useState(null);

    if (!data || !data.series) return null;

    return (
        <div className="text-white pb-12">
            <div className="space-y-20">
                {data.series.map((series) => (
                    <section
                        key={series.id}
                        id={`series-${series.id}`}
                        className="scroll-mt-28"
                    >
                        {/* SECTION HEADER */}
                        <div className="mb-6">
                            <h3 className="text-2xl font-bold text-white tracking-tight leading-none mb-1.5">
                                {series.label}
                            </h3>
                            <p className="text-[13px] text-[#a7a7a7] leading-snug">
                                {series.location} · {series.year} · {series.photos.length} photos
                            </p>
                        </div>

                        {/* IMAGE GRID */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
                            {series.photos.map((photo) => (
                                <figure
                                    key={photo.id}
                                    onClick={() => setLightbox(photo)}
                                    className={`relative overflow-hidden rounded-md bg-white/5 cursor-zoom-in group ${sizeClasses[photo.size] || sizeClasses.half}`}
                                >
                                    <img
                                        src={photo.url}
                                        alt={photo.caption}
                                        loading="lazy"
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                                    />
                                    <figcaption className="absolute inset-x-0 bottom-0 px-4 py-3 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                        <span className="text-[13px] font-medium text-white">
                                            {photo.caption}
                                        </span>
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            {/* LIGHTBOX — sits below the 64px album header, fills remaining album area */}
            {lightbox && (
                <div
                    className="fixed left-0 right-0 bottom-0 z-[100] bg-black/70 backdrop-blur-sm cursor-zoom-out animate-pov-fade"
                    style={{ top: 64 }}
                    onClick={() => setLightbox(null)}
                >
                    <div className="w-full h-full flex items-center justify-center p-6">
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="relative inline-flex flex-col rounded-lg overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/10 bg-[#181818] cursor-default animate-pov-zoom max-h-full"
                        >
                            <button
                                onClick={() => setLightbox(null)}
                                aria-label="Close"
                                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition z-10"
                            >
                                <X size={16} />
                            </button>
                            <img
                                src={lightbox.url}
                                alt={lightbox.caption}
                                className="block max-w-[75vw] w-auto h-auto min-h-0"
                                style={{ maxHeight: 'calc(100% - 48px)' }}
                            />
                            <div className="px-4 py-3 border-t border-white/10">
                                <p className="text-[13px] text-[#a7a7a7]">{lightbox.caption}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes pov-fade { from { opacity: 0; } to { opacity: 1; } }
                .animate-pov-fade { animation: pov-fade 0.2s ease-out; }
                @keyframes pov-zoom {
                    from { opacity: 0; transform: scale(0.96); }
                    to   { opacity: 1; transform: scale(1); }
                }
                .animate-pov-zoom { animation: pov-zoom 0.22s cubic-bezier(0.16, 1, 0.3, 1); }
            `}</style>
        </div>
    );
};

export default EditorialGallery;
