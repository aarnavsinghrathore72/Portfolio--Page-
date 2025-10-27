import React from "react";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Project from "./components/Project/Project";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BlurBlob from "./components/Blur_Blob";

const App = () => {
  return (
    <div className="bg-[#050414] min-h-screen">
      <BlurBlob
        position={{ top: "35%", left: "20%" }}
        size={{ width: "30%", height: "40%" }}
      />
      
      <div className="relative">
        <Navbar />
        <About />
        <Skills />
        <Experience />
        <Project />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default App;