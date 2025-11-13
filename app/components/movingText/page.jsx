"use client";
import React from "react";

const MovingText = () => {
  return (
    <div className="w-full overflow-hidden mt-5 bg-gray-100 py-3">
      <div className="relative flex whitespace-nowrap">
        {/* Track 1 */}
        <div className="animate-marquee flex items-center">
          <span className="mx-8 text-black font-bold text-3xl">MADE IN INDIA SINCE 1906</span>
          <button className="px-3 py-1 text-sm rounded-4xl text-white bg-orange-500">
            Our Legacy
          </button>
           <span className="mx-8 text-black font-bold text-3xl">MADE IN INDIA SINCE 1906</span>
          <button className="px-3 py-1 text-sm rounded-4xl text-white bg-orange-500">
            Our Legacy
          </button>
           <span className="mx-8 text-black font-bold text-3xl">MADE IN INDIA SINCE 1906</span>
          <button className="px-3 py-1 text-sm rounded-4xl text-white bg-orange-500">
            Our Legacy
          </button>
        </div>

        {/* Track 2 (duplicate for seamless loop) */}
        <div className="animate-marquee2 flex items-center absolute top-0">
           <span className="mx-8 text-black font-bold text-3xl">MADE IN INDIA SINCE 1906</span>
          <button className="px-3 py-1 text-sm rounded-4xl text-white bg-orange-500">
            Our Legacy
          </button>
          <span className="mx-8 text-black font-bold text-3xl">MADE IN INDIA SINCE 1906</span>
          <button className="px-3 py-1 text-sm rounded-4xl text-white bg-orange-500">
            Our Legacy
          </button>
           <span className="mx-8 text-black font-bold text-3xl">MADE IN INDIA SINCE 1906</span>
          <button className="px-3 py-1 text-sm rounded-4xl text-white bg-orange-500">
            Our Legacy
          </button>
        </div>
      </div>

      {/* Smooth continuous animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        @keyframes marquee2 {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee2 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default MovingText;
