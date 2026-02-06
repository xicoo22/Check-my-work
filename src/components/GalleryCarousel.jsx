import React from 'react';

const GalleryCarousel = ({ data }) => {
    if (!data) return null;
    
    return (
        <div className="mt-10 px-4 mb-20">
            <h3 className="text-xl font-bold text-white mb-6">{data.title}</h3>
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {data.images.map((img) => (
                    <div key={img.id} className="min-w-[280px] h-[200px] bg-gray-800 rounded-md overflow-hidden relative shrink-0 hover:scale-[1.02] transition cursor-pointer shadow-lg group">
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition"></div>
                        <img src={img.url} className="w-full h-full object-cover" alt={img.caption || 'Gallery'}/>
                        {img.caption && (
                            <div className="absolute bottom-3 left-3">
                                <span className="text-xs font-bold text-white bg-black/50 px-2 py-1 rounded backdrop-blur-sm">{img.caption}</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GalleryCarousel;