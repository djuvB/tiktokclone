import React, { useRef, useState, useEffect } from "react";
import { Video } from "../types";
import { Heart, MessageCircle, Share2, Music2, Disc } from "lucide-react";
import { motion } from "framer-motion";

interface VideoCardProps {
  video: Video;
  isActive: boolean;
}

export default function VideoCard({ video, isActive }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (isActive) {
      videoRef.current?.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current?.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current?.pause();
    } else {
      videoRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full h-full bg-black snap-start shrink-0 overflow-hidden">
      {/* Video */}
      <video
        ref={videoRef}
        src={video.url}
        className="w-full h-full object-cover"
        loop
        playsInline
        onClick={togglePlay}
        poster={video.thumbnail}
      />

      {/* Overlay Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 pb-20 bg-gradient-to-t from-black/80 to-transparent text-white">
        <div className="flex justify-between items-end">
          <div className="flex-1 mr-12">
            <h3 className="font-bold text-lg mb-1">@{video.user.username}</h3>
            <p className="text-sm mb-3 line-clamp-2">{video.description}</p>
            <div className="flex items-center space-x-2 text-sm font-medium">
              <Music2 className="w-4 h-4 animate-spin-slow" />
              <div className="overflow-hidden w-40">
                <p className="whitespace-nowrap animate-marquee">{video.songName}</p>
              </div>
            </div>
          </div>

          {/* Sidebar Actions */}
          <div className="flex flex-col items-center space-y-6 min-w-[50px]">
            <div className="relative">
              <img
                src={video.user.avatar}
                alt={video.user.username}
                className="w-12 h-12 rounded-full border-2 border-white object-cover"
              />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-pink-500 rounded-full p-0.5">
                <div className="w-4 h-4 flex items-center justify-center text-white text-xs font-bold">+</div>
              </div>
            </div>

            <button className="flex flex-col items-center space-y-1">
              <div className="p-2 bg-gray-800/50 rounded-full">
                <Heart className="w-8 h-8 text-white fill-white/20 hover:fill-red-500 hover:text-red-500 transition-colors" />
              </div>
              <span className="text-xs font-medium">{video.likes}</span>
            </button>

            <button className="flex flex-col items-center space-y-1">
              <div className="p-2 bg-gray-800/50 rounded-full">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <span className="text-xs font-medium">{video.comments}</span>
            </button>

            <button className="flex flex-col items-center space-y-1">
              <div className="p-2 bg-gray-800/50 rounded-full">
                <Share2 className="w-8 h-8 text-white" />
              </div>
              <span className="text-xs font-medium">{video.shares}</span>
            </button>

            <div className="animate-spin-slow">
               <Disc className="w-10 h-10 text-gray-800 fill-black rounded-full bg-gray-800" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
