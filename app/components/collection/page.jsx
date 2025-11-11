"use client"
import React from "react";
import collection from "./collection";                                           

const Collection = () => {
    console.log(collection)                                                             
  return (
    <>
      <div className="bg-white">                                                                                    
        <h1 className="text-blue-950 font-bold text-4xl p-6 text-center  ">COLLECTION</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-black hover:text-orange-400 ">
          {collection.map((item,index) => (
            <div key={index} className=" bg-white text-black hover:text-orange-400  ">
                <div className="overflow-hidden rounded-2xl hover:text-orange-400">
                    <img src={item.img} alt={item.name} className="transition ease-in-out hover:scale-105 duration-300 hover:text-orange-400 text-black"/>
                </div>
                <p className=" p-3 text-center hover:white cursor-pointer  ">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Collection;
