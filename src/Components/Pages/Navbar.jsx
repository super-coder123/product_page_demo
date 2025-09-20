import React, { useState } from 'react';
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  UserCircleIcon,
  ShoppingCartIcon,
} from '@heroicons/react/24/outline';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Section: Menu and Links */}
          <div className="flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-500 hover:text-gray-700 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon className="h-6 w-6" />
            </button>
            <div className="hidden md:flex space-x-8 ml-4">
              <a href="/sale" className="text-gray-600 hover:text-gray-900 font-medium">PT Glow Gala Sale</a>
              <a href="/combos" className="text-gray-600 hover:text-gray-900 font-medium">Combos</a>
              <a href="/homme" className="text-gray-600 hover:text-gray-900 font-medium">PT Homme</a>
            </div>
          </div>

          {/* Center Section: Logo */}
          <div className="flex-1 flex justify-center md:justify-center">
            <a href="/" className="flex-shrink-0">
              <span className="text-2xl font-serif tracking-widest text-gray-800">
                PT
              </span>
              <span className="block text-xs font-light tracking-widest uppercase text-gray-500">
                Personal Touch Skincare
              </span>
            </a>
          </div>

          {/* Right Section: Search, User, and Cart */}
          <div className="flex items-center space-x-4">
            <div className="relative hidden lg:block">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search For Skin Care"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <button className="p-2 text-gray-500 hover:text-gray-700 focus:outline-none">
              <span className="sr-only">Profile</span>
              <UserCircleIcon className="h-6 w-6" />
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 focus:outline-none">
              <span className="sr-only">Cart</span>
              <ShoppingCartIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1">
          <a href="/sale" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">PT Glow Gala Sale</a>
          <a href="/combos" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Combos</a>
          <a href="/homme" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">PT Homme</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
