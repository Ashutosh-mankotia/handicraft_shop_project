// "use client"

// import React from "react";
// import products from "./productShowcase";

// const ProductShowcase = () => {
//   return (
//     <>
//       <div className=" flex flex-wrap gap-1 ">
//       {products.map((product, index) => (
//         <div
//           key={index}
//           className={` bg-green-100 ${
//             index % 2 !== 0 ? "md:flex-row-reverse" : ""
//           }`}
//         >
//           {/* Image Section */}
//           <div className="flex w-1/3">
//             <img
//               src={product.img}
//               alt={product.name}
//               className="rounded-2xl shadow-lg  bg-red-300 "
//             />
//           </div>

//           {/* Text Section */}
//           <div className=" w-1/3 h-50 md:text-left bg-green-200">
//             <h2 className="text-2xl font-bold text-gray-800 leading-snug text-center">
//               {product.name}
//             </h2>
//             <p className="text-xl font-semibold text-amber-700 text-center">{product.price}</p>
//             <div className="text-center mt-5">

//             <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-3xl transition">
//               Shop Now 
//             </button>
//             </div>
//           </div>
//         // </div>
//       ))}
//     </div>
//     </>
//   );
// };

// export default ProductShowcase;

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
            className="w-full md:w-[48%] bg-green-100 rounded-2xl shadow-md overflow-hidden"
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
                <div className="w-full bg-green-200 p-6 flex flex-col justify-center items-center rounded-b-2xl ">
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
                <div className="w-full bg-green-200 p-6 flex flex-col justify-center items-center rounded-t-2xl">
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
