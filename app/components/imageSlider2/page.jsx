"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const ImageSlider2 = () => {
  const images = [
    "https://thebombaystore.com/cdn/shop/files/The_Bombay_Stores_Web_Banner21022024-22-min_1024x1024.jpg?v=1708582807",
    "https://thebombaystore.com/cdn/shop/files/TBS45950.jpg?v=1760095632",
    "https://thebombaystore.com/cdn/shop/files/The_Bombay_Stores_Web_Banner21022024-22-min_720x.jpg?v=1708582807",
  ];

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [slideWidth, setSlideWidth] = useState(1100);
  const timerRef = useRef(null);

  // Auto slide
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(
      () => setCurrent((prev) => (prev + 1) % images.length),
      2000
    );
    return () => clearInterval(timerRef.current);
  }, [paused, images.length]);

  // Dynamic resizing
  useEffect(() => {
    const measure = () => {
      const width =
        window.innerWidth >= 1200
          ? 1100
          : window.innerWidth - 40; // responsive shrink
      setSlideWidth(width);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="flex flex-col items-center w-full mt-10 relative">
           {/* Image wrapper */}
           <div
             className="relative rounded-2xl overflow-hidden"
             style={{
               width: `${slideWidth}px`,
               height:
                 window.innerWidth >= 1200
                   ? "500px"
                   : `${(slideWidth / 1100) * 500}px`,
             }}
             onMouseEnter={() => setPaused(true)}
             onMouseLeave={() => setPaused(false)}
           >
             {/* Slide Track */}
             <div
               className="flex transition-transform duration-700 ease-in-out"
               style={{
                 transform: `translateX(-${current * slideWidth}px)`,
                 width: `${images.length * slideWidth}px`,
               }}
             >
               {images.map((src, idx) => (
                 <img
                   key={idx}
                   src={src}
                   alt=""
                   className="object-cover flex-shrink-0"
                   style={{ width: `${slideWidth}px`, height: "100%" }}
                   draggable={false}
                 />
               ))}
             </div>
           </div>
     
           {/* Arrows and Dots below image */}
           <div className="flex items-center justify-between mt-4  w-full  ">
             {/* Left arrow */}
             <button
               onClick={prevSlide}
               className=" hover:text-gray-400 text-black px-10 "
             >
               <FaArrowLeft />
             </button>
     
             {/* Dots */}
             <div className="flex justify-center items-center gap-3  sm:order-none">
               {images.map((_, i) => (
                 <button
                   key={i}
                   onClick={() => setCurrent(i)}
                   className={`w-2 h-2 rounded-full transition-all ${
                     i === current ? "bg-black" : "bg-gray-400"
                   }`}
                 />
               ))}
             </div>
     
             {/* Right arrow */}
             <button
               onClick={nextSlide}
               className="hover:text-gray-400  text-black px-10 "
             >
               <FaArrowRight />
             </button>
           </div>
         </div>
  );
};

export default ImageSlider2;
