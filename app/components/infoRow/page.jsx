"use client";
import React from "react";
import { CiTrophy } from "react-icons/ci";
import { FaCartShopping } from "react-icons/fa6";
import { CgTrees } from "react-icons/cg";

const InfoRow = () => {
  return (
    <div className="flex justify-around items-center flex-wrap  text-white py-6 bg-orange-500">
      {/* Box 1 */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-1/3 flex-wrap">
        <CiTrophy className="text-5xl" />
        <div className="text-center sm:text-left ">
          <p className="text-lg font-medium">Authentic</p>
          <p className="text-lg font-medium">Handicraft</p>
          <p className="text-lg font-medium">Products</p>
        </div>
      </div>

      {/* Box 2 */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-1/3">
        <FaCartShopping className="text-5xl" />
        <div className="text-center sm:text-left">
          <p className="text-lg font-medium">Secure</p>
          <p className="text-lg font-medium">Shopping</p>
        </div>
      </div>

      {/* Box 3 */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-1/3">
        <CgTrees className="text-5xl" />
        <div className="text-center sm:text-left">
          <p className="text-lg font-medium">Sustainable &</p>
          <p className="text-lg font-medium">Responsible</p>
        </div>
      </div>
    </div>
  );
};

export default InfoRow;
