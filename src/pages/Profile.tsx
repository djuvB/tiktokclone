import React from "react";
import { CURRENT_USER, MOCK_VIDEOS } from "../data/mock";
import { Settings, Instagram, Globe, Music, MapPin } from "lucide-react";

export default function Profile() {
  const user = CURRENT_USER;
  const userVideos = MOCK_VIDEOS; // Just reusing for demo

  return (
    <div className="h-screen bg-white dark:bg-black text-black dark:text-white overflow-y-auto pb-20">
      {/* Header */}
      <div className="p-4 flex justify-between items-center border-b border-gray-800">
        <h1 className="font-bold text-lg">{user.username}</h1>
        <Settings className="w-6 h-6" />
      </div>

      {/* Info */}
      <div className="flex flex-col items-center pt-6 pb-4">
        <img
          src={user.avatar}
          alt={user.username}
          className="w-24 h-24 rounded-full object-cover border-4 border-gray-100 dark:border-gray-800"
        />
        <h2 className="mt-3 font-bold text-xl">@{user.username}</h2>
        <div className="flex items-center space-x-4 mt-4 text-center">
          <div>
            <span className="font-bold block text-lg">{user.following}</span>
            <span className="text-xs text-gray-500">Seguiti</span>
          </div>
          <div>
            <span className="font-bold block text-lg">{user.followers}</span>
            <span className="text-xs text-gray-500">Follower</span>
          </div>
          <div>
            <span className="font-bold block text-lg">12.5k</span>
            <span className="text-xs text-gray-500">Mi piace</span>
          </div>
        </div>

        <div className="mt-4 px-8 text-center">
          <p className="text-sm">{user.bio}</p>
          <div className="flex justify-center space-x-4 mt-2 text-blue-500 text-sm">
             <a href="#" className="flex items-center space-x-1"><Instagram className="w-4 h-4" /><span>Insta</span></a>
             <a href="#" className="flex items-center space-x-1"><Globe className="w-4 h-4" /><span>Sito</span></a>
          </div>
        </div>

        <div className="flex space-x-2 mt-6">
          <button className="px-8 py-2 bg-pink-500 text-white font-bold rounded-md text-sm">
            Modifica Profilo
          </button>
          <button className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded-md text-sm">
            <Music className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-t border-b border-gray-200 dark:border-gray-800 mt-2">
        <div className="flex-1 py-3 text-center border-b-2 border-black dark:border-white font-bold cursor-pointer">
          Video
        </div>
        <div className="flex-1 py-3 text-center text-gray-500 cursor-pointer">
          Preferiti
        </div>
        <div className="flex-1 py-3 text-center text-gray-500 cursor-pointer">
          Privati
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-0.5">
        {userVideos.map((video) => (
          <div key={video.id} className="aspect-[3/4] bg-gray-800 relative group cursor-pointer">
            <img src={video.thumbnail} className="w-full h-full object-cover" />
            <div className="absolute bottom-1 left-1 flex items-center text-white text-xs font-bold drop-shadow-md">
               <span className="mr-1">▶</span> {video.likes}
            </div>
          </div>
        ))}
        {/* Fillers */}
        {[1,2,3,4,5].map(i => (
           <div key={i} className="aspect-[3/4] bg-gray-900" />
        ))}
      </div>
    </div>
  );
}
