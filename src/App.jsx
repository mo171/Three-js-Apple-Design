import React from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import ProductViewer from "./components/ProductViewer";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <main className="bg-black">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Placeholders for other routes */}
        <Route path="/store" element={<HomePage />} />
        <Route path="/mac" element={<HomePage />} />
        <Route path="/iphone" element={<HomePage />} />
        <Route path="/watch" element={<HomePage />} />
        <Route path="/vision" element={<HomePage />} />
        <Route path="/airpods" element={<HomePage />} />
      </Routes>
    </main>
  );
}

export default App;
