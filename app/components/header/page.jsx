"use client";

import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { LuUser, LuShoppingCart } from "react-icons/lu";
import { RxHamburgerMenu } from "react-icons/rx";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-orange-400 flex justify-between items-center px-4 py-3 md:px-6 relative">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          {/* Desktop: Search Bar */}
          <div className="hidden md:flex items-center gap-2">
            <CiSearch className="text-3xl text-black" />
            <input
              type="text"
              className="bg-transparent outline-none text-black placeholder-black"
              placeholder="Search our store"
            />
          </div>

          {/* Mobile: Hamburger Icon */}
          <button
            className="md:hidden text-3xl text-black"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <RxHamburgerMenu />
          </button>
        </div>

        {/* Center Section: Logo */}
        <div className="flex justify-center items-center">
          <img
            src="https://thebombaystore.com/cdn/shop/files/Logo_--01_800x.png?v=1711456190"
            alt="The Bombay Store"
            className="h-9 md:h-11 object-contain"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5 relative">
          {/* User Dropdown */}
          <div className="relative group">
            <button className="text-3xl text-black">
              <LuUser />
            </button>

            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-44 bg-orange-400 border-b-4 border-black rounded-md shadow-md opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 z-50">
              <ul className="text-black text-sm">
                <li className="px-4 py-2 hover:bg-orange-300 cursor-pointer">
                  Login
                </li>
                <li className="px-4 py-2 hover:bg-orange-300 cursor-pointer">
                  Create New Account
                </li>
              </ul>
            </div>
          </div>

          {/* Cart */}
          <button className="text-3xl text-black">
            <LuShoppingCart />
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden  border-t border-black p-4">
          <div className="flex items-center gap-2">
            <CiSearch className="text-2xl text-black" />
            <input
              type="text"
              className="bg-transparent outline-none text-black placeholder-black w-full"
              placeholder="Search our store"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
