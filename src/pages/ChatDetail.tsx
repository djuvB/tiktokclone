import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MOCK_MESSAGES, MOCK_USERS } from "../data/mock";
import { ArrowLeft, Phone, Video, Send } from "lucide-react";
import { cn } from "../lib/utils";

export default function ChatDetail() {
  const { id } = useParams();
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [newMessage, setNewMessage] = useState("");
  
  // Mocking user based on ID logic (simplified)
  const otherUser = MOCK_USERS[0]; 

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    const msg = {
      id: Date.now().toString(),
      senderId: "me",
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
    };
    
    setMessages([...messages, msg]);
    setNewMessage("");
  };

  return (
    <div className="h-screen bg-white dark:bg-black text-black dark:text-white flex flex-col pb-safe">
      {/* Header */}
      <div className="p-3 flex items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black z-10">
        <div className="flex items-center space-x-3">
          <Link to="/messages">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="flex items-center space-x-2">
            <img src={otherUser.avatar} className="w-8 h-8 rounded-full" />
            <div>
              <h3 className="font-bold text-sm">{otherUser.displayName}</h3>
              <p className="text-xs text-gray-500">Online ora</p>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4 text-gray-500">
          <Phone className="w-5 h-5" />
          <Video className="w-5 h-5" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex w-full",
              msg.isMe ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[75%] px-4 py-2 rounded-2xl text-sm",
                msg.isMe
                  ? "bg-blue-500 text-white rounded-br-none"
                  : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-bl-none"
              )}
            >
              <p>{msg.text}</p>
              <span className={cn("text-[10px] block text-right mt-1 opacity-70", msg.isMe ? "text-blue-100" : "text-gray-400")}>
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800">
        <form onSubmit={handleSend} className="flex items-center space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Scrivi un messaggio..."
            className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button type="submit" className="p-2 bg-blue-500 rounded-full text-white hover:bg-blue-600 transition">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
