"use client"
import React from "react";
import collection from "./collection";                                           

const Collection = () => {
    console.log(collection)                                                             
  return (
    <>
      <div className="bg-white">                                                                                    
        <h1 className="text-blue-950 font-bold text-4xl p-6 text-center">COLLECTION</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 ">
          {collection.map((item,index) => (
            <div key={index} className=" bg-white  ">
                <div className="">
                    <img src={item.img} alt={item.name} className=" rounded-2xl transition ease-in-out hover:scale-150"/>
                </div>
                <p className="text-black p-3 text-center hover:white cursor-pointer hover:text-orange-400">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Collection;
