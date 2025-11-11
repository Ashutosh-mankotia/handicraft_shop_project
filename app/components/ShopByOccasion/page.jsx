"use client";
import React from "react";
import shopDetailsTop from "./shopDetailsTop";
import shopDetailsBottom from "./shopDetailsBottom";

const ShopByOccasion = () => {
  return (
    <>
      {/* --- Heading Section --- */}
      <div className="text-center my-6">
        <h1 className="text-2xl font-bold text-black">Shop By Occasion</h1>
        <p className="text-black mt-4 mb-8 text-xl">
          Hand picked products for all your gifting needs!
        </p>
      </div>

      
      <div className="w-11/12 mx-auto grid overflow-hidden ">
       
        <div className="grid grid-cols-3 ">
          {shopDetailsTop.map((event, index) => (
            <div key={index} className="relative group">
              <img
                src={event.img}
                alt={event.name}
                className="w-full h-full object-cover  transition-transform duration-300 group-hover:scale-105"
              />
              <button className="absolute bottom-5 left-5 bg-black text-white px-6 py-2 rounded-3xl text-lg hover:bg-orange-500">
                {event.title}
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 overflow-hidden ">
          {shopDetailsBottom.map((event, index) => (
            <div key={index} className="relative group">
              <img
                src={event.img}
                alt={event.name}
                className="w-full h-full object-cover  transition-transform duration-300 group-hover:scale-105"
              />
              <button className="absolute bottom-3 left-3 bg-black text-white px-6 py-2 rounded-3xl text-lg hover:bg-orange-500">
                {event.title}
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ShopByOccasion;
