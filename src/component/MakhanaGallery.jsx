
import { useEffect, useRef, useState } from "react";

const galleryItems = [
  { type: "image", src: "/gallery/photo1.jpeg", alt: "Veenuts makhana collection" },
  { type: "image", src: "/gallery/photo2.jpeg", alt: "Premium makhana" },
  { type: "image", src: "/gallery/photo3.jpeg", alt: "Veenuts product range" },
  { type: "image", src: "/gallery/photo4.jpeg", alt: "Premium quality foxnuts" },
  { type: "image", src: "/gallery/photo5.jpeg", alt: "Veenuts makhana" },
  { type: "image", src: "/gallery/photo6.jpeg", alt: "Makhana selection" },
  { type: "image", src: "/gallery/photo7.jpeg", alt: "Veenuts collection" },
  { type: "image", src: "/gallery/photo8.jpeg", alt: "Premium foxnuts" },
  {
    type: "video",
    src: "/gallery/video.mp4",
    poster: "/gallery/video-poster.jpg",
    alt: "Discover the Veenuts makhana journey",
  },
];

export default function MakhanaGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const videoRef = useRef(null);

  const activeItem = galleryItems[activeIndex];

  const nextSlide = () => {
    setActiveIndex((current) =>
      (current + 1) % galleryItems.length
    );
  };

  const prevSlide = () => {
    setActiveIndex((current) =>
      (current - 1 + galleryItems.length) % galleryItems.length
    );
  };

  useEffect(() => {
    // Keep the video slide on screen until the visitor moves on.
    if (isPaused || activeItem.type === "video") return;

    const interval = setInterval(() => {
      setActiveIndex((current) =>
        (current + 1) % galleryItems.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, activeIndex, activeItem.type]);

  return (
    <section
      className="relative bg-[#faf8f3] py-10 md:py-14 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">

        {/* HEADING */}
        <div className="text-center mb-10 md:mb-14">

          <p className="text-[#b58a45] uppercase tracking-[0.35em] text-[10px] md:text-xs font-semibold mb-4">
            A Glimpse of Veenuts
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#183b56] tracking-tight">
            Quality You Can See
          </h2>

          <div className="w-12 h-[2px] bg-[#b58a45] mx-auto mt-5 mb-4" />

          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Explore our world of premium makhana, where quality,
            care and tradition come together.
          </p>

        </div>

        {/* GALLERY */}
        <div className="relative max-w-5xl mx-auto">

          {/* MAIN DISPLAY */}
          <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-white border border-[#e9e2d5] shadow-[0_18px_50px_rgba(24,59,86,0.09)]">

            <div className="relative h-[280px] sm:h-[400px] md:h-[510px] flex items-center justify-center bg-[#f4f0e8] p-3 sm:p-5 md:p-7">

              {activeItem.type === "image" ? (
                <img
                  key={activeItem.src}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="w-full h-full object-contain rounded-xl transition-opacity duration-500"
                />
              ) : (
                <video
                  ref={videoRef}
                  key={activeItem.src}
                  src={activeItem.src}
                  poster={activeItem.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain rounded-xl"
                >
                  Your browser does not support video playback.
                </video>
              )}

              {/* SLIDE LABEL */}
              <div className="absolute top-5 left-5 md:top-8 md:left-8 pointer-events-none">
                <span className="bg-white/90 backdrop-blur-md text-[#183b56] text-[10px] uppercase tracking-[0.2em] font-semibold px-4 py-2 rounded-full shadow-sm">
                  {activeItem.type === "video" ? "Our Story in Motion" : "Veenuts Gallery"}
                </span>
              </div>

            </div>
          </div>

          {/* PREVIOUS BUTTON */}
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2 md:-left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white text-[#183b56] shadow-lg border border-[#eee8dc] hover:bg-[#183b56] hover:text-white transition-all duration-300 flex items-center justify-center text-2xl"
          >
            &#8249;
          </button>

          {/* NEXT BUTTON */}
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 md:-right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white text-[#183b56] shadow-lg border border-[#eee8dc] hover:bg-[#183b56] hover:text-white transition-all duration-300 flex items-center justify-center text-2xl"
          >
            &#8250;
          </button>

        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="flex flex-col items-center mt-7 md:mt-9 gap-4">

          <div className="flex items-center justify-center gap-2">
            {galleryItems.map((item, index) => (
              <button
                key={item.src}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-[3px] rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-9 bg-[#b58a45]"
                    : "w-3 bg-[#d8d0c1] hover:bg-[#183b56]"
                }`}
              />
            ))}
          </div>

          <p className="text-xs tracking-[0.2em] text-gray-400 font-medium">
            {String(activeIndex + 1).padStart(2, "0")}
            <span className="mx-2 text-[#b58a45]">/</span>
            {String(galleryItems.length).padStart(2, "0")}
          </p>

        </div>

      </div>
    </section>
  );
}

