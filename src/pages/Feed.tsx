import React, { useState, useRef, useEffect } from "react";
import VideoCard from "../components/VideoCard";
import { MOCK_VIDEOS } from "../data/mock";

export default function Feed() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (containerRef.current) {
      const index = Math.round(
        containerRef.current.scrollTop / containerRef.current.clientHeight
      );
      setActiveIndex(index);
    }
  };

  return (
    <div 
      ref={containerRef}
      onScroll={handleScroll}
      className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-black no-scrollbar"
    >
      <div className="fixed top-4 left-0 right-0 z-40 flex justify-center space-x-4 text-white font-bold text-shadow">
        <span className="opacity-60 cursor-pointer hover:opacity-100">Seguiti</span>
        <span className="border-b-2 border-white pb-1 cursor-pointer">Per Te</span>
      </div>

      {MOCK_VIDEOS.map((video, index) => (
        <div key={video.id} className="h-screen w-full snap-start">
          <VideoCard video={video} isActive={index === activeIndex} />
        </div>
      ))}
    </div>
  );
}
