"use client";
import React from "react";
import topTrendingProducts from "./topTrendingProducts";

const Top_products = () => {
  console.log(topTrendingProducts);
  return (
    <>
      <div >
        <h1 className="text-4xl font-bold bg-white text-blue-950">Top Trending Products</h1>

        <div className="bg-white">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5  gap-4 p-5  ">
            {topTrendingProducts.map((product, index) => (
              <div 
                key={product.id || index}
                className="rounded-2xl transition-all  p-1"
              >
                {/* Placeholder image */}
                <div className="rounded-3xl flex items-center justify-center overflow-hidden ">
                  <div className="hover:scale-105 transition-transform ease-in-out">{product.img ? (
                    <img
                      src={product.img}
                      alt={product.name}
                      className="object-contain h-full w-full "
                    />
                  ) : (
                    <span className=" text-sm">No Image</span>
                  )}


                  </div>
                </div>

                <h3 className="text-lg font-semibold mt-3 text-gray-800 text-center">
                  {product.name}
                </h3>

                <div className="flex justify-center items-center gap-2 mt-2">
                  <p className="text-orange-600 font-bold">₹ {product.price}</p>
                  {product.regularPrice && (
                    <p className="text-gray-400 line-through text-sm">
                      ₹ {product.regularPrice}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Top_products;
