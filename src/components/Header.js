import { useState } from "react";
import dlogo from "./asseets/images/N_digi_logo.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const links = ["Home", "About", "Career", "Services"];

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 left-0 z-50 bg-gradient-to-r from-white to-blue-500">
      {/* Navbar container */}
      <div className="container mx-auto flex justify-between items-center px-6 py-4 relative z-10">
        {/* Logo */}
        <div className="flex items-center">
          <img src={dlogo} alt="Logo" className="h-12 w-auto" />
        </div>

        {/* Desktop Menu */}
{/* Desktop Menu */}
<ul className="hidden m-2 md:flex items-center space-x-6 rounded-full bg-white shadow-md hover:shadow-xl transition transform hover:-translate-y-1 text-gray-700 font-semibold">
  {links.map((link) => (
    <li key={link} className="relative group">
      <a
        href={`#${link.toLowerCase()}`}
        className="flex items-center justify-center w-14 h-14 mx-4  hover:text-blue-600"
      >
        {link}
      </a>
    </li>
  ))}
</ul>


        {/* Desktop Buttons */}
        {/* Desktop Buttons */}
<div className="hidden md:flex space-x-4 items-center">
  {/* Get Started Button (Dynamic Gradient Shine) */}
  <button className="relative px-6 py-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-100 to-blue-500 text-white font-semibold shadow-lg transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-[0_0_20px_rgba(147,51,234,0.6)]">
    <span className="relative z-10">Get Started</span>
    <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-full blur-sm"></span>
  </button>

  {/* Login Button (3D Pop Effect) */}
  <button className="px-6 py-2 rounded-full font-semibold text-white bg-blue-600 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(251,191,36,0.6)] transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-105">
    Login
  </button> 
</div>


        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white shadow-lg transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96 py-4" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col items-center space-y-4 font-medium">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-gray-700 hover:text-blue-600 transition"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </a>
            </li>
          ))}
          <li>
              <button className="relative px-6 py-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-100 to-blue-500 text-white font-semibold shadow-lg transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-[0_0_20px_rgba(147,51,234,0.6)]">
    <span className="relative z-10">Get Started</span>
    <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-full blur-sm"></span>
  </button>
          </li>
          <li>
              {/* Login Button (3D Pop Effect) */}
  <button className="px-6 py-2 rounded-full font-semibold text-white bg-blue-600 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(251,191,36,0.6)] transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-105">
    Login
  </button> 
          </li>
        </ul>
      </div>

      {/* Bottom Curve */}
      {/* <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-full h-6"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1440 50"
        >
          <path
            fill="#ffffff"
            d="M0,0 C720,50 720,50 1440,0 L1440,50 L0,50 Z"
          ></path>
        </svg>
      </div> */}
    </nav>
  );
}














