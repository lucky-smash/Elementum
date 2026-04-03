'use client';

import { FC } from 'react';


const Navbar: FC = () => {
  return (
    <nav className="w-full bg-white  md:px-16 pt-6 ">
      <div className="flex justify-around items-center">
        {/* Logo */}
        <div className="relative">
          <span>
            <img
              src="/images/Elementum.png"
              alt="Elementumlogo"
              width={140}
            />
          </span>

        </div>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center space-x-10 text-sm text-black font-medium">
          <li><a href="#home" className="hover:text-gray-900 transition-colors">Home</a></li>
          <li><a href="#studio" className="hover:text-gray-900 transition-colors">Studio</a></li>
          <li><a href="#services" className="hover:text-gray-900 transition-colors">Services</a></li>
          <li><a href="#contact" className="hover:text-gray-900 transition-colors">Contact</a></li>
          <li><a href="#faq" className="hover:text-gray-900 transition-colors">FAQs</a></li>
        </ul>

        {/* Hamburger - mobile */}
        <button className='w-6 h-6'>
          <img src="/images/hamburger.png" alt="hamburger" />
        </button>
      </div>

    </nav>
  );
};

export default Navbar;
