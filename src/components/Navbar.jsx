import Logo from "../assets/logo.png"
import { useState, useEffect } from 'react';

export default function Navbar() {

    const [scrolled, setScrolled] = useState(false);

      useEffect(() => {
        const handleScroll = () => {
          setScrolled(window.scrollY > 1500);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);

    return (
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className={`flex items-center justify-between rounded-2xl px-6 py-3 shadow-xl transition-all
             ${scrolled
               ? "bg-neutral-900/40 backdrop-blur-xl border border-white/10"
               : "bg-white/10 backdrop-blur-md border border-white/20 text-white"
             }`}
          >
            
            <div className="text-white font-bold text-xl tracking-tighter">
              <a href="#main-wrapper">
                <img src={Logo} className="w-8 cursor-pointer"/>
              </a>
            </div>

            <div className="hidden md:flex items-center gap-8 text-white/90 font-medium">
              <a href="#main-wrapper" className="hover:text-teal-400 transition-colors">Home</a>
              <a href="#about" className="hover:text-teal-400 transition-colors">About</a>
              <a href="#skills" className="hover:text-teal-400 transition-colors">Skills</a>
              <a href="#projects" className="hover:text-teal-400 transition-colors">Projects</a>
              <a href="#certificate" className="hover:text-teal-400 transition-colors">Certificate</a>
            </div>

            <div className="flex items-center">
              <a href="#contact" className="bg-teal-500/80 hover:bg-teal-500 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all backdrop-blur-sm">
                Why Me
              </a>
            </div>
          </div>
        </div>
      </nav>
    );
  };