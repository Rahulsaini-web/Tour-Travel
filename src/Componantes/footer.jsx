import React from "react";
import Logo from "../assets/images/logo.png"
import { CiLocationOn } from "react-icons/ci";
import { LuPhoneCall } from "react-icons/lu";
import { TfiEmail } from "react-icons/tfi";

function Footer() {
    return (
        <>
            <div className="pt-20 pb-14 bg-[#004274e7]">
                <div className="container grid grid-cols-1 lg:grid-cols-5 sm:grid-cols-3 justify-center">
                    <div className="lg:pl-5 pl-3">
                        <a href="/" className="flex items-center gap-3">
                            <img alt="" src={Logo} className="h-12 w-auto" />
                        </a>
                        <div className="flex mt-5 mb-6">
                            <CiLocationOn className="text-6xl mr-3 text-blue-600" /><p className="text-lg font-light text-white">4371 Koontz Lane, Palm Springs,California, USA</p>
                        </div>
                        <div className="flex mb-6">
                            <LuPhoneCall className="text-2xl mr-3 text-blue-600" /><p className="text-md font-bold text-white cursor-pointer hover:text-[#FB8C35] transition duration-300">+01 2345 67890 123</p>
                        </div>
                        <div className="flex mb-5">
                            <TfiEmail className="text-2xl mr-3 text-blue-600" /><p className="text-sm font-light text-white cursor-pointer hover:text-[#FB8C35] transition duration-300">info@gmail.com</p>
                        </div>
                    </div>
                    <div className="lg:pl-20 pl-3 mb-4">
                        <h1 className="text-3xl font-medium text-left text-white">Search</h1>
                        <ul className="lg:mt-10 mt-2 sm:flex-row text-left lg:text-center justify-center gap-10">
                            {[
                                "Homes for sale",
                                "Homes for rent",
                                "Apartment for sale",
                                "Apartment for rent",
                            ].map((item, index) => (
                                <li key={index} className="sm:flex mb-6 lg:mb-4 cursor-pointer hover:text-[#FB8C35] transition duration-300 items-center text-white font-normal text-md">
                                    {item}
                                </li>
                            ))}
                        </ul>   
                    </div>
                    <div className="lg:pl-14 pl-3 mb-4">
                        <h1 className="text-3xl font-medium text-white">Locations</h1>
                        <ul className="lg:mt-10 mt-2 sm:flex-row text-left lg:text-center justify-center gap-10">
                            {[
                                "Castro",
                                "Haight Ashbury",
                                "Hayes Valley",
                                "North Beach",
                            ].map((item, index) => (
                                <li key={index} className="sm:flex mb-4 cursor-pointer hover:text-[#FB8C35] transition duration-300 items-center text-white font-normal text-md">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:pl-12 pl-3 mb-4">
                        <h1 className="text-3xl font-medium text-white">Company</h1>
                        <ul className="lg:mt-10 mt-2 sm:flex-row text-left lg:text-center justify-center gap-10">
                            {[
                                "About us",
                                "Services",
                                "Press",
                                "Ress",
                            ].map((item, index) => (
                                <li key={index} className="sm:flex mb-4 cursor-pointer hover:text-[#FB8C35] transition duration-300 items-center text-white font-normal text-md">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="pl-3 pr-3">
                        <h1 className="text-3xl font-medium text-white">Our Gallery</h1>
                        <ul className="lg:mt-10 mt-4 grid grid-cols-3 gap-2 justify-center h-30">
                            {[
                                { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSov4JFbVDW3OADDX3_ftXLHYfMl6GfV7Z12g&s" },
                                { img: "https://plus.unsplash.com/premium_photo-1661962428918-6a57ab674e23?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFqYXN0aGFufGVufDB8fDB8fHww" },
                                { img: "https://royalrajasthancab.com/wp-content/uploads/2025/09/Best-Time-for-a-Romantic-Dinner-on-Sand-Dunes.webp" },
                                { img: "https://static.wixstatic.com/media/2012ea_b6501cb2d70b4293a0547c599efc30b9~mv2.jpg/v1/fill/w_340,h_238,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2012ea_b6501cb2d70b4293a0547c599efc30b9~mv2.jpg" },
                                { img: "https://www.rajasthantourplanner.com/blog/wp-content/uploads/2018/01/honeymoon-destinations-jaisalmer.jpg" },
                                { img: "https://www.jaipurtaxiservices.com/blogtour/best-honeymoon-destination-in-rajasthan.webp" },
                            ].map((item, index) => (
                                <li
                                    key={index} className="cursor-pointer hover:scale-105 transition duration-300 flex justify-center">
                                   <a href="galleryapp">
                                    <div className="relative group">
                                        <img src={item.img} alt="" className="w-full md:w-full h-15" />
                                        <div className="absolute inset-0 flex items-center outline-0 justify-center bg-white/20 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-300 ease-in-out"></div>
                                    </div>
                                     </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <div className="lg:pt-6 lg:pb-6 pt-5 pb-1 bg-[#004274e7]">
                <p className="text-center text-lg font-semibold text-white">© 2026 <a href="/" className="hover:text-[#FB8C35] transition duration-300">PixelGenix </a>IT Solution. All Rights Reserved.</p>
            </div>
        </>
    )
}
export { Footer }