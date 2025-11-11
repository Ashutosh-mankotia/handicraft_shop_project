"use client";
import React, { useState } from "react";

const Text = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <>
    
   <div className="bg-white">

    <div className="w-11/12 mx-auto text-left my-12 text-blue-900">
      {/* ---------- Header ---------- */}
      <div className="text-left mb-10">
        <h1 className="text-xl md:text-xl font-bold mb-2">
          Welcome to The Bombay Store
        </h1>
        <h2 className=" md:text-xl">
          Your Destination for Original Swadeshi Craftsmanship
        </h2>
      </div>

      {/* ---------- Intro Paragraph ---------- */}
      <p className="text-base md:text-lg leading-relaxed mb-1">
        At The Bombay Store, we pride
        ourselves on celebrating the rich heritage of India through our
        exquisite range of handcrafted products. With our new website, we bring
        the charm of our iconic stores right to your doorstep, making it easier
        than ever to buy handicrafts online. Our collection, deeply rooted in
        the Swadeshi movement, showcases the finest in Indian artistry, ensuring
        that every piece you buy is a testament to our cultural legacy.
      </p>

      <p className=" mb-5">#OriginalSwadeshi</p>

      {/* ---------- Read More Button (initially visible) ---------- */}
      {!showMore && (
        <div className="text-left">
          <button
            onClick={() => setShowMore(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-9 py-3 rounded-3xl shadow-md transition"
          >
            Read More
          </button>
        </div>
      )}

      {/* ---------- Hidden Content (shown on Read More) ---------- */}
      {showMore && (
        <div className="space-y-10 mt-10">
          {/* Home Decor */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Home Decor Items</h3>
            <p className="leading-relaxed">
              Breathe new life into your living space with our exquisite
              collection of home decor online. Explore handcrafted wall
              hangings, sculptures, paintings, and artifacts — each imbued with
              cultural heritage and timeless artistry. Shop home decor items
              online and discover treasures that reflect your personal style and
              add a touch of India's vibrant tradition to your home.
            </p>
          </div>

          {/* Wall Decor */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Wall Decor Items</h3>
            <p className="leading-relaxed">
              Elevate your space with our captivating collection of wall decor
              items. Explore handcrafted wall hangings, paintings and
              sculptures. Each piece is a unique work of art, adding personality
              and cultural flair to your walls. Shop online and discover the
              perfect piece to express your style and create a captivating focal
              point.
            </p>
          </div>

          {/* Decorative Gifts */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">
              Decorative Gift Items
            </h3>
            <p className="leading-relaxed">
              Delight loved ones with decorative gift items from The Bombay
              Store. Our selection includes unique, handcrafted pieces perfect
              for any celebration. Shop now for memorable, Indian-inspired gifts.
            </p>
          </div>

          {/* Bookmarks */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Bookmarks</h3>
            <p className="leading-relaxed">
              The Bombay Store offers a collection of brass bookmarks,
              handcrafted by skilled artisans. These beautiful and functional
              pieces add a touch of elegance to your favourite books and make a
              thoughtful gift for any bookworm. Choose from a variety of designs
              and find the perfect bookmark to complement your style.
            </p>
            <p className="leading-relaxed mt-2">
              Discover beautifully crafted wooden bookmarks at The Bombay Store.
              Each piece is a work of art, perfect for gifting or personal use.
              Enhance your reading experience with our unique bookmarks.
            </p>
          </div>

          {/* Tote Bags */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Tote Bags</h3>
            <p className="leading-relaxed">
              Shop stylish and functional tote bags at The Bombay Store. Our
              collection features unique, handcrafted designs perfect for any
              occasion. These versatile bags are ideal for everyday errands,
              shopping trips, or carrying your favourite book to the park. Carry
              a piece of Indian artistry wherever you go.
            </p>
          </div>

          {/* Radha Krishna */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Radha Krishna Murtis</h3>
            <p className="leading-relaxed">
              Celebrate divine love and devotion with our collection of Radha
              Krishna murtis. Choose from a variety of styles and materials, each
              depicting the eternal bond between Radha and Krishna.
            </p>
          </div>

          {/* Ganesh */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Ganesh Idols</h3>
            <p className="leading-relaxed">
              Invite prosperity and remove obstacles from your life with a
              beautiful Ganesh idol from The Bombay Store. Lord Ganesh, the
              elephant-headed God, is revered as the remover of obstacles and the
              bringer of good luck. Our collection features Ganesh idols in
              various sizes and styles, allowing you to find the perfect one to
              grace your home or office.
            </p>
          </div>

          {/* Ram Darbar */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Ram Darbar Idols</h3>
            <p className="leading-relaxed">
              Celebrate the divine with Ram Darbar Idols from The Bombay Store.
              Handcrafted with precision, these idols depict the holy family and
              add spiritual charm to your home.
            </p>
          </div>

          {/* Buddha */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Buddha Idols</h3>
            <p className="leading-relaxed">
              Invite peace and serenity into your home with Buddha Idols from The
              Bombay Store. Each idol is meticulously crafted to reflect
              spiritual elegance. Shop now for tranquillity and beauty.
            </p>
          </div>

          {/* Ashok Stambh */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Ashok Stambh</h3>
            <p className="leading-relaxed">
              Symbolize strength and unity with the Ashok Stambh from The Bombay
              Store. Perfect for home decor, this handcrafted piece reflects
              Indian heritage and pride. Shop now for timeless elegance.
            </p>
            <p className="leading-relaxed mt-2">
              Add a historical touch to your decor with the Wooden Ashoka Pillar.
              Handcrafted to perfection, this piece embodies India's rich
              cultural heritage.
            </p>
          </div>

          {/* ---------- Read Less Button ---------- */}
          <div className="text-center mt-10">
            <button
              onClick={() => setShowMore(false)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg shadow-md transition"
            >
              Read Less
            </button>
          </div>
        </div>
      )}
    </div>
   </div>

     </>
  );
};

export default Text;
