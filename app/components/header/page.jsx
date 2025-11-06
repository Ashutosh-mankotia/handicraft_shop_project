"useClient";

import React from "react";
import { CiSearch } from "react-icons/ci";
import { LuUser } from "react-icons/lu";
import { LuShoppingCart } from "react-icons/lu";

const Header = () => {
  return (
    <>
      <div className="w-full h-20 bg-orange-400 flex justify-between items-center p-6 relative">
        <ul className="flex justify-start items-center gap-5">
          <li className="text-black text-3xl">
            <CiSearch />
          </li>
          <li>
            <input
              type="text"
              className=" text-black border border-none"
              placeholder="Search our store"
            />
          </li>
        </ul>
        <ul className="flex justify-center items-center text-4xl text-red-100 hover:text-black font-semibold mr-30 md:justify-start">
          <li>THE BOMBAY STORE</li>
        </ul>
        <ul className="flex justify-end items-center gap-5 relative">
          <li className="relative group">
            <button className=" w-8 h-8 text-3xl text-black hover:text-white">
              <LuUser />
            </button>
            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 z-10">
              <ul className="text-gray-800 text-sm">
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Login
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Create New Account
                </li>
              </ul>
            </div>
          </li>
          <li>
            <button className=" w-8 h-8 text-3xl text-black">
              <LuShoppingCart />
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Header;
