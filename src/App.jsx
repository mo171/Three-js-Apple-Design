import React from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";

function App() {
  return (
    <main className="bg-black">
      <NavBar />
      <Routes>
        <Route path="/" element={<Hero />} />
        {/* Placeholders for other routes */}
        <Route path="/store" element={<Hero />} />
        <Route path="/mac" element={<Hero />} />
        <Route path="/iphone" element={<Hero />} />
        <Route path="/watch" element={<Hero />} />
        <Route path="/vision" element={<Hero />} />
        <Route path="/airpods" element={<Hero />} />
      </Routes>
    </main>
  );
}

export default App;
