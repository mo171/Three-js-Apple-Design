import React from "react";
import { Routes, Route } from "react-router-dom";
// import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import ProductViewer from "../components/ProductViewer";

function HomePage() {
  return (
    <>
    <Hero />
    <ProductViewer />
    </>
  );
}

export default HomePage;