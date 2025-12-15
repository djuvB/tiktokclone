import React, { useState } from "react";
import { User, Heart, Send, Gift } from "lucide-react";
import { MOCK_USERS } from "../data/mock";

export default function Live() {
  const [message, setMessage] = useState("");
  const [comments, setComments] = useState([
    { user: "fan_numero1", text: "Sei fortissima! 😍" },
    { user: "luca_music", text: "Suona Wonderwall!" },
    { user: "prod_mark", text: "Che voce..." },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setComments([...comments, { user: "Tu", text: message }]);
    setMessage("");
  };

  return (
    <div className="h-screen w-full bg-gray-900 relative text-white flex flex-col">
      {/* Live Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=800&q=80" 
          alt="Live Stream" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
      </div>

      {/* Header */}
      <div className="relative z-10 p-4 flex items-center justify-between mt-8">
        <div className="flex items-center space-x-2 bg-black/40 rounded-full p-1 pr-4">
          <img src={MOCK_USERS[0].avatar} className="w-8 h-8 rounded-full" />
          <div className="flex flex-col">
            <span className="text-xs font-bold">{MOCK_USERS[0].username}</span>
            <span className="text-[10px] text-red-500 flex items-center">
              <span className="w-2 h-2 bg-red-500 rounded-full mr-1 animate-pulse" />
              LIVE
            </span>
          </div>
        </div>
        <div className="bg-black/40 px-3 py-1 rounded-full text-xs font-bold">
          👁️ 1.2k
        </div>
      </div>

      {/* Chat Area */}
      <div className="relative z-10 flex-1 flex flex-col justify-end p-4 pb-24 space-y-4">
        <div className="h-48 overflow-y-auto space-y-2 mask-image-b">
          {comments.map((c, i) => (
            <div key={i} className="flex items-start space-x-2 text-sm">
              <span className="font-bold text-gray-300">{c.user}:</span>
              <span className="text-white/90">{c.text}</span>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="flex items-center space-x-2">
          <form onSubmit={handleSend} className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Commenta..."
              className="w-full bg-black/40 border border-white/20 rounded-full py-2 px-4 text-sm text-white focus:outline-none focus:border-white/50"
            />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-white/80">
              <Send className="w-4 h-4" />
            </button>
          </form>
          <button className="p-2 bg-pink-600 rounded-full hover:bg-pink-700 transition">
            <Gift className="w-5 h-5 text-white" />
          </button>
          <button className="p-2 bg-gray-800/60 rounded-full">
            <Share2 className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}

import { Share2 } from "lucide-react";
