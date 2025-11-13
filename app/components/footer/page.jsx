"use client";

import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaPinterest,
} from "react-icons/fa";

import { LuClock3 } from "react-icons/lu";

const Footer = () => {
  return (
    <>
      <footer className="bg-black text-gray-300 pt-5 px-6 pb-5 ">
        <div className=" mx-auto grid  md:grid-cols-6 sm:grid-cols-1 gap-5 text-[14px] font-bold leading-4.5">
          {/* image section  */}

          <div className=" ">
            <img
              src="https://thebombaystore.com/cdn/shop/files/Bombay_Store_Logo_-_Vertical_90d31671-f7c7-483b-8f35-10607a58a6c7.jpg?v=1616760961"
              alt=""
              className="w-full mx-10  md:w-25 pr-1 lg:pr-1  sm:pr-20"
            />
          </div>

          {/* 🏢 Contact Section */}
          <div className="w-55">
            <div className="flex gap-3 items-center mb-2 leading-10">
              <FaPhoneAlt className="text-gray-400" />
              <span>+91-8657432320</span>
            </div>

            <div className="flex gap-3 items-center mb-2 leading-10">
              <FaEnvelope />
              <a
                href="mailto:orders@bombaystore.com"
                className="hover:text-white"
              >
                orders@bombaystore.com
              </a>
            </div>
            <div className="flex gap-3 items-center mb-2">
              <LuClock3 className="text-gray-400" />
              <span className="">Mon to Sat (10 am – 6 pm)</span>
            </div>

            <div className="mb-2">
              <p className="mb-0  mr-2">Store Locations & Timing</p>
              <p className="leading-10">For Complaints & Feedback</p>
              <p className="hover:text-white ml-3 mt-0">feedback@bombaystore.com</p>
            </div>
          </div>

          {/* 🛍 Shop Section */}
          <div className=" w-33 mx-10 text-left">
            <h2 className=" text-white mb-3 ">Shop</h2>
            <ul className="space-y-1 ">
              <li>
                <a href="#" className="hover:text-white">
                  Ganesha
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Graphic Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Home Décor
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Artefacts
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Accessories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Souvenirs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Gifting
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Stores
                </a>
              </li>
            </ul>
          </div>

          {/*  Company Section */}
          <div className="text-left w-30">
            <h2 className=" text-white mb-3">About Us</h2>
            <ul className="space-y-1">
              <li>
                <a href="#" className="hover:text-white">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Career
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Investor Relations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  New Suppliers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Our Policies
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/*  Shop by Price Section */}
          <div className="text-left">
            <h2 className=" font-semibold text-white mb-3">Shop by Price</h2>
            <ul className="space-y-1">
              <li>
                <a href="#" className="hover:text-white">
                  Below Rs. 500
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Rs. 501 – Rs. 1000
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Rs. 1001 – Rs. 2500
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Rs. 2501 – Rs. 5000
                </a>
              </li>
            </ul>
          </div>

          {/* 🌐 Social Icons */}
          <div className="text-left">
            <h2 className="text-lg font-semibold text-white mb-3">
              Follow us on »
            </h2>
            <div className="flex gap-8 mt-4 justify-left flex-wrap items-start ">
              <a href="#" className="hover:text-blue-500">
                <FaFacebookF />
              </a>
              <a href="#" className="hover:text-pink-500">
                <FaInstagram />
              </a>
              <a href="#" className="hover:text-sky-400">
                <FaTwitter />
              </a>
              <a href="#" className="hover:text-blue-500">
                <FaLinkedin />
              </a>
              <a href="#" className="hover:text-red-500">
                <FaPinterest />
              </a>
            </div>
          </div>
        </div>

        <div>{/* try  */}</div>
      </footer>

      <div className="text-center bg-neutral-600  text-sm border-t border-zinc-700 p-3 w-full">
        © {new Date().getFullYear()} The Bombay Store. All Rights Reserved.
      </div>
    </>
  );
};

export default Footer;
