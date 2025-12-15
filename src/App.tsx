import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Feed from "./pages/Feed";
import Messages from "./pages/Messages";
import ChatDetail from "./pages/ChatDetail";
import Profile from "./pages/Profile";
import Live from "./pages/Live";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Feed />} />
          <Route path="messages" element={<Messages />} />
          <Route path="messages/:id" element={<ChatDetail />} />
          <Route path="profile" element={<Profile />} />
          <Route path="discover" element={<div className="p-10 text-center">Pagina Scopri (In arrivo)</div>} />
          <Route path="create" element={<Live />} /> {/* Mocking Create as Live for demo */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
