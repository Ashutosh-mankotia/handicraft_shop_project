"use client"
import React from "react";
import categories from "./categories";

const Category = () => {
    console.log(categories)
  return (
    <>
      <div className="bg-white px-16">
        <h1 className="text-gray-500 text-4xl mb-7  text-center">Featured Categories</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 ">
          {categories.map((item,index) => (
            <div key={index} className=" bg-white text-black hover:text-orange-400  ">
                <div className="overflow-hidden rounded-2xl">
                    <img src={item.img} alt={item.name} className=" rounded-2xl transition ease-in-out hover:scale-105"/>
                </div>
                <p className=" p-2 text-center ">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Category;
