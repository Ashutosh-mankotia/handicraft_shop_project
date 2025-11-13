"use client";

import React from "react";
import products from "./productShowcase";

const ProductShowcase = () => {
  return (
    <>
      <div className="flex flex-wrap justify-center gap-5 bg-white pt-10">
        {products.map((product, index) => (
          <div
            key={index}
            className="w-full md:w-[48%] bg-green-100 rounded-2xl shadow-md overflow-hidden flex flex-col sm:h-[420px]" // ✅ equal height on small screens
          >
            {/* For odd/even index arrangement */}
            {index % 2 === 0 ? (
              <>
                {/* Image on top */}
                <div className="w-full h-86 overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="h-56 md:h-84 object-cover mx-auto rounded-t-2xl transition-all ease-in-out hover:scale-105"
                  />
                </div>

                {/* Text below */}
                <div className="w-full bg-green-200 p-6 flex flex-col justify-center items-center rounded-b-2xl flex-grow">
                  <h2 className="text-sm font-bold text-gray-800 mb-2 text-center">
                    {product.name}
                  </h2>
                  <p className="text-sm font-semibold text-amber-700 text-center mb-5">
                    ₹{product.price}
                  </p>
                  <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-2 rounded-3xl transition text-sm">
                    Shop Now
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Text on top */}
                <div className="w-full bg-green-200 p-6 flex flex-col justify-center items-center rounded-t-2xl flex-grow">
                  <h2 className="text-sm font-bold text-gray-800 mb-2 text-center">
                    {product.name}
                  </h2>
                  <p className="text-sm font-semibold text-amber-700 text-center mb-5">
                    ₹{product.price}
                  </p>
                  <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-2 rounded-3xl transition text-sm">
                    Shop Now
                  </button>
                </div>

                {/* Image below */}
                <div className="w-full overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="h-56 md:h-84 object-cover mx-auto rounded-b-2xl transition-all ease-in-out hover:scale-105"
                  />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductShowcase;
