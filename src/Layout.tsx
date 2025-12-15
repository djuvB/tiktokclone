import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import BottomNav from "./components/BottomNav";

export default function Layout() {
  const location = useLocation();
  // Hide bottom nav on specific pages if needed, e.g., inside a chat
  const hideNav = location.pathname.startsWith("/messages/");

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      <div className="max-w-md mx-auto bg-black min-h-screen relative shadow-2xl overflow-hidden">
        <Outlet />
        {!hideNav && <BottomNav />}
      </div>
    </div>
  );
}
