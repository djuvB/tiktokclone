import React from "react";
import { Link } from "react-router-dom";
import { MOCK_CHATS } from "../data/mock";
import { ArrowLeft, Edit } from "lucide-react";

export default function Messages() {
  return (
    <div className="h-screen bg-white dark:bg-black text-black dark:text-white flex flex-col pb-20">
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center space-x-4">
          <Link to="/">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold">Messaggi Diretti</h1>
        </div>
        <Edit className="w-6 h-6" />
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {MOCK_CHATS.map((chat) => (
          <Link
            to={`/messages/${chat.id}`}
            key={chat.id}
            className="flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition"
          >
            <div className="relative">
              <img
                src={chat.user.avatar}
                alt={chat.user.username}
                className="w-14 h-14 rounded-full object-cover"
              />
              {chat.user.isArtist && (
                <span className="absolute -bottom-1 -right-1 bg-blue-500 text-white text-[10px] px-1 rounded-full border border-black">
                  🎵
                </span>
              )}
            </div>
            <div className="ml-4 flex-1">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold">{chat.user.displayName}</h3>
                <span className="text-xs text-gray-500">{chat.timestamp}</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                {chat.unread > 0 ? (
                  <span className="font-bold text-black dark:text-white">{chat.lastMessage}</span>
                ) : (
                  chat.lastMessage
                )}
              </p>
            </div>
            {chat.unread > 0 && (
              <div className="ml-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                {chat.unread}
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
