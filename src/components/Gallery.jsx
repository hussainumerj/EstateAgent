import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes, FaExpand } from "react-icons/fa";

function Gallery({ images }) {
  // Tracks currently displayed image index
  const [activeIndex, setActiveIndex] = useState(0);
  // Controls lightbox visibility
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Navigation handlers with wrap-around
  const prev = () => setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div>
      {/* Main image display - responsive height changes from 320px to 420px on tablets */}
      <div className="relative rounded-2xl overflow-hidden bg-zinc-100 h-80 sm:h-[420px]">
        <img
          src={images[activeIndex]}
          alt={`Property image ${activeIndex + 1}`}
          className="w-full h-full object-cover cursor-zoom-in"
          onClick={() => setLightboxOpen(true)}
          onError={(e) => { e.target.src = "https://placehold.co/800x500/f4f4f0/999?text=No+Image"; }}
        />

        {/* Lightbox trigger button - appears top-right with expand icon */}
        <button
          onClick={() => setLightboxOpen(true)}
          className="absolute top-3 right-3 bg-black/40 hover:bg-black/70 text-white p-2 rounded-lg text-xs flex items-center gap-1 transition"
        >
          <FaExpand /> View full size
        </button>

        {/* Navigation arrows - centered vertically with semi-transparent background */}
        <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2.5 rounded-full transition">
          <FaChevronLeft />
        </button>
        <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2.5 rounded-full transition">
          <FaChevronRight />
        </button>

        {/* Image counter - centered at bottom with pill-shaped background */}
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
          {activeIndex + 1} / {images.length}
        </span>
      </div>

      {/* Thumbnail navigation - horizontally scrollable on small screens */}
      <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition ${
              i === activeIndex ? "border-amber-500" : "border-transparent opacity-50 hover:opacity-80"
            }`}
          >
            <img src={src} alt={`Thumb ${i + 1}`} className="w-full h-full object-cover"
              onError={(e) => { e.target.src = "https://placehold.co/64x64/f4f4f0/999?text=?"; }} />
          </button>
        ))}
      </div>

      {/* Lightbox modal - fullscreen overlay with 95% opacity black background */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setLightboxOpen(false)}>
          {/* Close button - top-right with hover effect */}
          <button className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition" onClick={() => setLightboxOpen(false)}>
            <FaTimes />
          </button>
          
          {/* Full-size image - contained within viewport without cropping */}
          <img
            src={images[activeIndex]} alt="Full size"
            className="max-w-full max-h-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
            onError={(e) => { e.target.src = "https://placehold.co/800x600/f4f4f0/999?text=No+Image"; }}
          />
          
          {/* Lightbox navigation - larger buttons with white background for better visibility */}
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full text-xl transition">
            <FaChevronLeft />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full text-xl transition">
            <FaChevronRight />
          </button>
        </div>
      )}
    </div>
  );
}

export default Gallery;