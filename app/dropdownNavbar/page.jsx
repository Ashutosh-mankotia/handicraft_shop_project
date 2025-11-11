"use client";
import React, { useState, useEffect } from "react";
import { IoChevronDownOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { LuUser, LuShoppingCart } from "react-icons/lu";
import DropdownData from "./dropdownData";

const DropdownNavbar = () => {
  const [isSticky, setIsSticky] = useState(false);

  const mainMenu = DropdownData.slice(0, 5);
  const moreLinks = DropdownData.slice(5);

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const visibleMenus = isSticky
    ? [
        ...mainMenu,
        {
          name: "More Links",
          columns: moreLinks.map((menu) => ({
            title: menu.name,
            items: menu.columns?.flatMap((col) => col.items) || [],
          })),
        },
      ]
    : DropdownData;

  return (
    <div
      className={`w-full sticky top-0 z-50 transition-all duration-300 ${
        isSticky ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto flex items-center ${
          isSticky ? "justify-around py-3 px-6" : "justify-center py-4 px-6"
        }`}
      >
        {/* LEFT: Search icon only when sticky */}
        {isSticky && (
          <div className="flex items-center">
            <CiSearch className="text-2xl text-gray-700 cursor-pointer hover:text-black transition" />
          </div>
        )}

        {/* CENTER: Menu Items */}
        <ul className="hidden md:flex gap-6 text-gray-800 font-medium">
          {visibleMenus.map((menu, index) => (
            <li key={index} className="relative group">
              <span className="flex items-center gap-1 border-b-4 border-transparent group-hover:border-black pb-1 transition">
                {menu.name}
                {menu.columns?.length > 0 && (
                  <IoChevronDownOutline className="text-sm" />
                )}
              </span>

              {/* Dropdown */}
              {menu.columns?.length > 0 && (
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full mt-3 bg-white shadow-xl border-b-4 border-black p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 text-left ${
                    menu.columns.length > 1
                      ? "grid grid-cols-3 gap-8 min-w-[700px]"
                      : "grid grid-cols-1 gap-4 min-w-[220px]"
                  }`}
                >
                  {menu.columns.map((col, i) => (
                    <div key={i}>
                      {col.title && (
                        <h3 className="font-semibold mb-1">{col.title}</h3>
                      )}
                      {col.items && (
                        <ul>
                          {col.items.map((item, j) => (
                            <li
                              key={j}
                              className="text-gray-700 py-1 cursor-pointer hover:text-black"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* RIGHT: User + Cart icons only when sticky */}
        {isSticky && (
          <div className="flex items-center gap-4 text-xl text-gray-700">
            <LuUser className="cursor-pointer hover:text-black" />
            <LuShoppingCart className="cursor-pointer hover:text-black" />
          </div>
        )}
      </div>
    </div>
  );
};

export default DropdownNavbar;
