"use client";
import React from "react";

const SilverCollection = () => {
  const products = [
    {
      name: "Silver Samai 212.2 gm",
      price: "₹ 45,800",
      img: "https://thebombaystore.com/cdn/shop/files/1_05bafbfe-0f35-47f7-8b9c-7a1acc7d584b_720x.jpg?v=1753420113",
    },
    {
      name: "Silver Shivling & Nandi Decorated with Stonework 183 gm",
      price: "₹ 48,700",
      img: "https://thebombaystore.com/cdn/shop/files/TBS38662_5_720x.jpg?v=1753420612",
    },
    {
      name: "Silver Laxmi Sitting on Lotus Decorated with Stonework 161 gm",
      price: "₹ 55,000",
      img: "https://thebombaystore.com/cdn/shop/files/012_1de73cdd-576d-4d46-9156-b753adcd4ab5_720x.jpg?v=1753420651",
    },
    {
      name: "Silver Radha Krishna Standing with Cow Decorated with Stonework 143 gm",
      price: "₹ 43,000",
      img: "https://thebombaystore.com/cdn/shop/files/01_884aff6a-2e60-40d8-b7ef-2367bd35eb65_720x.jpg?v=1753420647",
    },
  ];

  return (
    <>
    
    <div className="w-11/12 mx-auto my-12 grid grid-cols-1 md:grid-cols-2 gap-10 ">
      {/* Left Fixed Section */}
      <div className="md:sticky md:top-10 ">
        <div className="relative rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://thebombaystore.com/cdn/shop/files/webbsite_silver.jpg?v=1760077208%201500w%201500h"
            alt="Silver Sitting Ganesha"
            className="w-full h-[520px] object-cover"
          />
          {/* Overlay Text Box */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md text-center text-gray-800 px-6 py-4 rounded-xl w-10/12 shadow-md opacity-80">
            <p className="text-3xl text-black opacity-90">₹ 575,000</p>
            <p className="text-lg font-medium text-gray-700 mt-1">
              Silver Sitting Ganesha in 2 Tone Finish 2059 gm
            </p>
            <button className="mt-3 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-medium transition-all">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      {/* Right Scrollable Product List (scrollbar hidden) */}
      <div className="space-y-10 overflow-y-scroll h-[600px] pr-2 overflow-auto [scrollbar-width:none] ">
        {products.map((product, index) => (
          <div
          key={index}
            className="transition-all duration-300 p-4 "
          >
            <img
              src={product.img}
              alt={product.name}
              className="mx-auto h-[350px] object-contain rounded-3xl bg-white"
              />
            <div className="mt-4 text-center opacity-90">
              <h3 className="text-lg font-medium text-gray-900">
                {product.name}
              </h3>
              <p className="text-lg font-semibold text-gray-900 mt-1">
                {product.price}
              </p>
            </div>
          </div>
        ))}
      </div>







overflow-auto [scrollbar-width:none]
      
    </div>

        </>




  );
};

export default SilverCollection;
