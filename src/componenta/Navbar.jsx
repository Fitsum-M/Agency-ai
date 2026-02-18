import React, { useState, useEffect } from 'react';
import logo_svg from '../assets/logo.svg';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '#Home' },
    { name: 'Service', path: '#Service' },
    { name: 'OurWork', path: '#OurWork' },
    { name: 'ContactUs', path: '#ContactUs' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 md:px-16 lg:px-32 transition-all duration-500 z-50 
      ${isScrolled ? "bg-white/80 shadow-md backdrop-blur-lg py-3" : "bg-transparent py-6"}`}>
      
      <img src={logo_svg} alt="Logo" className="h-8" />

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link, i) => (
          <a key={i} href={link.path} className={`group flex flex-col font-medium transition-colors ${isScrolled ? "text-gray-800" : "text-gray-900"}`}>
            {link.name}
            <div className="bg-blue-800 h-0.5 w-0 group-hover:w-full transition-all duration-300" />
          </a>
        ))}
      </div>

      <div className="hidden md:block">
        <button className="px-8 py-2.5 rounded-full bg-blue-800 text-white font-medium hover:bg-blue-900 transition-all shadow-lg shadow-blue-800/20">
          Connect
        </button>
      </div>
      <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
      </button>
    </nav>
  );
};

export default Navbar;