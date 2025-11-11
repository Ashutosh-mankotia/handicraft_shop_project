"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaArrowLeft ,FaArrowRight } from "react-icons/fa";


const ImageSlider = () => {
  const images = [
    "https://thebombaystore.com/cdn/shop/files/TBS45950.jpg?v=1760095632",
    "https://thebombaystore.com/cdn/shop/files/TBS45950.jpg?v=1760095632",
    "https://thebombaystore.com/cdn/shop/files/TBS45950.jpg?v=1760095632",
    "https://thebombaystore.com/cdn/shop/files/TBS45950.jpg?v=1760095632",
     "https://thebombaystore.com/cdn/shop/files/TBS45950.jpg?v=1760095632",
    
  ];

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);
  };

  useEffect(() => {
    if (!paused) resetTimer();
    return () => clearInterval(timerRef.current);
  }, [paused, images.length]);

  const goTo = (index) => {
    setCurrent(index % images.length);
    if (!paused) {
      clearInterval(timerRef.current);
      resetTimer();
    }
  };

  const nextSlide = () => goTo((current + 1) % images.length);
  const prevSlide = () => goTo((current - 1 + images.length) % images.length);

  return (
    <>
    
      <div className="w-full h-[500px] bg-gradient-to-b from-orange-100 to-white pt-15">


     
    <div className="flex flex-col items-center w-full">
      {/* Image area */}
      <div
        className="relative overflow-hidden rounded-4xl"
        style={{ width: "1100px", height: "500px" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Slide Track */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${current * 1100}px)`,
            width: `${images.length * 1100}px`,
          }}
        >
          {images.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`Slide ${idx + 1}`}
              className="w-[1100px] h-[500px] object-cover flex-shrink-0"
              draggable={false}
            />
          ))}
        </div>
      </div>

      {/* Controls (outside) */}
      <div className="flex items-center justify-around gap-60 w-full mt-5 ">
        <button
          onClick={prevSlide}
         className=" hover:text-gray-300 text-black rounded-full p-3 transition"
        >
          <FaArrowLeft className="text-sm" />
        </button>

        {/* Dots */}
        <div className="flex gap-3">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === current
                  ? "bg-white border border-gray-400 scale-110"
                  : "bg-gray-400 hover:bg-black"
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className=" hover:text-gray-300 text-black rounded-full p-3 transition"
        >
          <FaArrowRight className="text-sm" />
        </button>
      </div>
    </div>
     </div>
    
    </>
  );
};

export default ImageSlider;
