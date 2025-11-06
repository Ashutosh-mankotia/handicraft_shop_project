import React from "react";

const WelcomeToStore = () => {
  return (
    <>
      <div className="text-black bg-white">

    <div className="p-8">

      <h1 className="mt-20 font-bold">Welcome to The Bombay Store.</h1>
      <p className="my-5">Your Destination for Original Swadeshi Craftsmanship</p>
      <p className="leading-8">
        At The Bombay Store, we pride ourselves on celebrating the rich heritage
        of India through our exquisite range of handcrafted products. With our
        new website, we bring the charm of our iconic stores right to your
        doorstep, making it easier than ever to buy handicrafts online. Our
        collection, deeply rooted in the Swadeshi movement, showcases the finest
        in Indian artistry, ensuring that every piece you buy is a testament to
        our cultural legacy.
      </p>
      <p className="mb-3 mt-1">#OrignalSwadeshi</p>
      <button className="bg-orange-500 px-10 text-white py-3 rounded-4xl mt-5">Read More</button>
    </div>

      <div className="bg-orange-500 mt-9 flex  justify-around p-7 text-white font-bold">
        <div className="flex gap-3 ">
          <div>logo</div>
          <p className="w-25">Authentic Handicraft Products</p>
        </div>
        {/* 2nd  */}
        <div className="flex gap-3">
          <div>logo</div>
          <p className="w-25">Secure Shopping</p>
          </div>
        
        {/* 3rd */}
        <div className="flex gap-3">
          <div>logo</div>
          <p className="w-25">Sustainable & Responsible</p>
        </div>
      </div>

        
      </div>

    </>
  );
};

export default WelcomeToStore;
