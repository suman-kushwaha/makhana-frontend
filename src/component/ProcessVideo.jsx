
import { useRef, useState, useEffect } from "react";

export default function ProcessVideo() {
  const videoRef = useRef(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [isLoop, setIsLoop] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
    video.loop = isLoop;

    if (isAutoplay) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isAutoplay, isMuted, isLoop]);

  return (
    <div className="relative w-full">

      {/* VIDEO */}
      <video
        ref={videoRef}
        src="/video.mp4"
        autoPlay
        muted={isMuted}
        loop={isLoop}
        playsInline
        controls
        preload="metadata"
        className="block w-full h-auto rounded-2xl"
      />

      {/* VIDEO SETTINGS */}
      <div className="
        absolute top-3 left-2 right-2
        z-30
        flex flex-wrap items-center justify-center
        gap-2
        pointer-events-none
      ">

        <button
          type="button"
          onClick={() => setIsMuted(prev => !prev)}
          className="pointer-events-auto bg-black/75 text-white text-xs px-3 py-2 rounded-full shadow-lg"
        >
          {isMuted ? "Sound Off" : "Sound On"}
        </button>

        <button
          type="button"
          onClick={() => setIsAutoplay(prev => !prev)}
          className="pointer-events-auto bg-black/75 text-white text-xs px-3 py-2 rounded-full shadow-lg"
        >
          {isAutoplay ? "Autoplay On" : "Autoplay Off"}
        </button>

        <button
          type="button"
          onClick={() => setIsLoop(prev => !prev)}
          className="pointer-events-auto bg-black/75 text-white text-xs px-3 py-2 rounded-full shadow-lg"
        >
          {isLoop ? "Loop On" : "Loop Off"}
        </button>

      </div>
    </div>
  );
}
