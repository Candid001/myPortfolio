import React from "react";
import { ChevronDown, Github, Linkedin, Mail, Download } from "lucide-react";
import pic from "../assets/basitimg.jpg";

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="py-20 min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-950/40 to-pink-900/30 px-4 sm:px-6 lg:px-8"
    >
      {/* Content */}
      <div className="max-w-5xl w-full text-center relative z-10 space-y-8">
        {/* Profile Image */}
        <div className="flex justify-center">
          <img
            src={pic}
            alt="Profile"
            className="w-32 sm:w-40 md:w-48 lg:w-56 h-auto rounded-full shadow-lg border-4 border-indigo-600 object-cover bg-white"
          />
        </div>

        {/* Heading */}
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Mustapha A'Basit Olamide
            </span>
          </h1>

          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 font-light">
            Frontend Developer & UI/UX Enthusiast
          </h2>
        </div>

        {/* Description */}
        <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          I build responsive and user-friendly web applications using modern
          technologies. Focused on clean code, precise design, and good user
          experience.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-medium transition duration-300 transform hover:scale-105">
            View My Work
          </button>
          <button className="border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white px-8 py-3 rounded-lg font-medium transition duration-300 flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download CV
          </button>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center space-x-6">
          <a
            href="https://github.com/Candid001"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-transform duration-300 hover:scale-110"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/mustapha-abdulbasit-339912168/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-transform duration-300 hover:scale-110"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:abdulbasitmustapha1@gmail.com"
            className="text-gray-400 hover:text-white transition-transform duration-300 hover:scale-110"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-white transition duration-300 animate-bounce"
      >
        <ChevronDown className="h-6 w-6" />
      </button>
    </section>
  );
};

export default Hero;
