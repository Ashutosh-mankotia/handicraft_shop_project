"use client";
import React from "react";
import topTrendingProducts from "./topTrendingProducts";
 
const Top_products = () => {
  return (
    <>
    
<div className="bg-white py-10 animate-fadeIn mt-30">
<h1 className="text-4xl font-bold text-blue-950 text-center mb-8">
        Top Trending Products
</h1>
 
      <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-5 lg:grid-cols-5 gap-6 px-5">
        {topTrendingProducts.map((product, index) => (
<div
            key={product.id || index}
            className="rounded-2xl animate-fadeUp"
            style={{ animationDelay: `${index * 100}ms` }}
>
            {/* Product Image */}
<div className="rounded-3xl flex items-center justify-center overflow-hidden group bg-gray-50 aspect-square">
              {product.img ? (
<img
                  src={product.img}
                  alt={product.name}
                  className="object-contain h-full w-full transform transition-transform duration-300 ease-in-out group-hover:scale-105"
                />
              ) : (
<span className="text-sm text-gray-500">No Image</span>
              )}
</div>
 
            {/* Product Name */}
<h3 className="text-lg font-semibold mt-3 text-gray-800 text-center">
              {product.name}
</h3>
 
            {/* Price */}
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
  </>
  );
};
 
export default Top_products;