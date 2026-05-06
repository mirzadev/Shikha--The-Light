import React from "react";
import "./App.css";
import "react-router-dom"; //npm install react-router-dom
import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/NavbarItems/Navbar";
import Home from "./Routes/Home";
import AboutUs from "./Routes/AboutUs";
import AboutExecCom from "./Routes/AboutExecCom";
import ShikhaAbout from "./Routes/ShikhaAbout";
import ConstBylaws from "./Routes/ConstBylaws";
import Contact from "./Routes/ContactUs";
import MultimediaGallery from "./Routes/MultimediaGallery";
import PhotoGallery from "./Routes/ShikhaPhotoGalley";
function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/aboutShikha" element={<ShikhaAbout />} />
        <Route path="/execCommMem" element={<AboutExecCom />} />
        <Route path="/constitution" element={<ConstBylaws />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/multimedia" element={<MultimediaGallery />} />
        <Route path="/photoGallery" element={<PhotoGallery />} />
      </Routes>
    </div>
  );
}

export default App;
