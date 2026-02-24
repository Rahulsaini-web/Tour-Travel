import React, { useState } from "react";
import { GoArrowRight } from "react-icons/go";
import {  Link } from "react-router-dom"
import { motion } from "motion/react"

const links = [
  { name: "Sell", href: "/sellproperty" },
  { name: "Buy", href: "/property" },
];

function Hero() {
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [price, setPrice] = useState("");

  const locations = ["Jaipur", "Udaipur", "Bikaner", "Jodhpur", "Jaisalmer"];
  const propertyTypes = ["Morden", "Luxury", "Classic", "New"];
  const prices = ["50000 - 1000000", "1000000 - 2000000", "2000000 - 5000000", "5000000 - 10000000"];

  return (
    <div className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-40">
      <img alt="" src="https://www.tourmyindia.com/blog//wp-content/uploads/2021/04/Best-Places-to-Visit-in-Jaisalmer.jpg" className="absolute inset-0 -z-10 w-full h-full object-cover object-right md:object-center" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl lg:mx-0">
          <p className="mt-8 text-lg font-medium text-gray-300 sm:text-xl/8">
            Industry professional. Reliable
          </p>
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="mt-4 text-4xl font-semibold text-white sm:text-7xl">
            Choose an Ideal place to reside with{" "}
            <span className="font-light sm:text-7xl lg:text-7xl">your family.</span>
          </motion.h2>
        </div>
        <div className="mt-10 flex flex-wrap gap-2">
          {links.map((link, idx) => (
            <Link
              key={link.name}
              to={link.href}
              className={`px-6 py-3 rounded-t text-white font-semibold transition-colors duration-200
              ${idx === 0 ? "bg-blue-400" : "bg-orange-400"}`}>
              {link.name}
            </Link>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row max-w-xl">
          <select
            value={location} onChange={(e) => setLocation(e.target.value)} className="px-4 py-3 rounded-b border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:outline-none w-full sm:w-1/3 cursor-pointer">
            <option value="">Location</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <select
            value={propertyType} onChange={(e) => setPropertyType(e.target.value)} className="px-4 py-3 rounded-b border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:outline-none w-full sm:w-1/3 cursor-pointer">
            <option value="">Property Type</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <select
            value={price} onChange={(e) => setPrice(e.target.value)} className="px-4 py-3 rounded-b border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:outline-none w-full sm:w-1/3 cursor-pointer">
            <option value="">Price</option>
            {prices.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <Link to="/property">
            <button className="bg-[#FF8C35] text-white rounded-r-lg cursor-pointer text-xl lg:text-center flex md:justify-center w-full items-center pt-4 pb-3 ps-3 pe-5">
              <GoArrowRight />
            </button>
          </Link>
        </div>
        <p className="mt-6 text-white max-w-xl font-semibold text-lg">
          We have more than <span className="text-[#FF8C35]">12,000</span> apartments and places to choose from.
        </p>
      </div>
    </div >
  );
}

export { Hero };