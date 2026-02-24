import React from "react";
import { PiArrowBendDownRightBold } from "react-icons/pi";
import { MdOutlineBed } from "react-icons/md";
import { PiBathtubBold } from "react-icons/pi";
import { TbParking } from "react-icons/tb";
import { LiaVectorSquareSolid } from "react-icons/lia";
import { LuPlus } from "react-icons/lu";
import { motion } from "motion/react";

function AboutApp() {
    return (
        <div className="pt-10">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}>
                        <p className="font-normal text-lg text-[#004274]">About</p>
                        <h2 className="md:text-4xl font-bold text-3xl text-blue-900">
                            Today Sells{" "}
                            <span className="font-normal text-blue-700">Properties</span>
                        </h2>
                        <p className="text-gray-600 mt-6 leading-relaxed">
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                            quae ab illo inventore veritatis et quasi architecto beatae vitae
                            dicta sunt explicabo.
                        </p>
                        <ul className="mt-8 space-y-4">
                            {[
                                "Nemo enim ipsam voluptatem quia voluptas",
                                "Live Music Cocets at Luviana",
                                "Taudantium, totam rem aperiam",
                                "Our SecretIsland Boat Tour is Just for You",
                            ].map((item, index) => (
                                <li key={index} className="flex items-center text-[#004274] font-medium">
                                    <span className="mr-3 text-lg"><PiArrowBendDownRightBold /></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-10 text-center">
                            <div className="flex flex-col items-center group">
                                <div className="w-20 h-20 rounded-full bg-pink-100 group-hover:bg-[#FF8C35] transition duration-500 flex items-center justify-center shadow-sm">
                                    <MdOutlineBed className="text-[#004274] group-hover:text-white transition duration-500" size={34} />
                                </div>
                                <p className="mt-4 font-semibold text-[#004274]">3 Bedrooms</p>
                            </div>
                            <div className="flex flex-col items-center group">
                                <div className="w-20 h-20 rounded-full bg-pink-50 group-hover:bg-[#FF8C35] transition duration-500 flex items-center justify-center shadow-sm">
                                    <PiBathtubBold className="text-[#004274] group-hover:text-white transition duration-500" size={34} />
                                </div>
                                <p className="mt-4 font-semibold text-[#004274]">3 Bathrooms</p>
                            </div>
                            <div className="flex flex-col items-center group">
                                <div className="w-20 h-20 rounded-full bg-pink-50 group-hover:bg-[#FF8C35] transition duration-500 flex items-center justify-center shadow-sm">
                                    <TbParking className="text-[#004274] group-hover:text-white transition duration-500" size={34} />
                                </div>
                                <p className="mt-4 font-semibold text-[#004274]">1 Car Parking</p>
                            </div>
                            <div className="flex flex-col items-center group">
                                <div className="w-20 h-20 rounded-full bg-pink-50 group-hover:bg-[#FF8C35] transition duration-500 flex items-center justify-center shadow-sm">
                                    <LiaVectorSquareSolid className="text-[#004274] group-hover:text-white transition duration-500" size={34} />
                                </div>
                                <p className="mt-4 font-semibold text-[#004274]">Square Ft</p>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }} className="space-y-6">
                        <div className="rounded-xl overflow-hidden shadow-lg relative group">
                            <img src="https://www.tourmyindia.com/socialimg/rajasthan-tourism.jpg" />
                            <div className="absolute inset-0 flex items-center justify-center bg-white/40 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 duration-400 ease-in-out"></div>
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 duration-500 delay-150 ease-in-out"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <LuPlus className="bg-red-600 rounded-full text-4xl text-white cursor-pointer scale-0 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition duration-500 ease-in-out" />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="rounded-xl overflow-hidden shadow-lg relative group">
                                <img src="https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/menu/29_new.jpg" alt="" className="w-full h-48 object-cover" />
                                <div className="absolute inset-0 flex items-center justify-center bg-white/20 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 duration-300 ease-in-out"></div>
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 duration-500 delay-150 ease-in-out"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <LuPlus className="bg-red-600 rounded-full text-4xl text-white cursor-pointer scale-0 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition duration-500 ease-in-out" />
                                </div>
                            </div>
                            <div className="rounded-xl overflow-hidden shadow-lg relative group">
                                <img src="https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/others/jais.jpg" alt="" className="w-full h-48 object-cover" />
                                <div className="absolute inset-0 flex items-center justify-center bg-white/20 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 duration-300 ease-in-out"></div>
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 duration-500 delay-150 ease-in-out"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <LuPlus className="bg-red-600 rounded-full text-4xl text-white cursor-pointer scale-0 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition duration-500 ease-in-out" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export { AboutApp };
