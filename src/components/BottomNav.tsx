import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Search, PlusSquare, MessageCircle, User } from "lucide-react";
import { cn } from "../lib/utils";

export default function BottomNav() {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Search, label: "Scopri", path: "/discover" },
    { icon: PlusSquare, label: "", path: "/create", isSpecial: true },
    { icon: MessageCircle, label: "DM", path: "/messages" },
    { icon: User, label: "Profilo", path: "/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black text-white border-t border-gray-800 z-50 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          
          if (item.isSpecial) {
            return (
              <Link key={item.path} to={item.path} className="relative">
                <div className="w-12 h-8 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-lg flex items-center justify-center">
                   <div className="w-10 h-7 bg-white rounded flex items-center justify-center">
                      <PlusSquare className="w-5 h-5 text-black" />
                   </div>
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center w-16 space-y-1",
                isActive ? "text-white" : "text-gray-500"
              )}
            >
              <item.icon className={cn("w-6 h-6", isActive && "fill-current")} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
