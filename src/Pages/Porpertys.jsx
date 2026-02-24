import React, { useState } from "react";
import { Link } from "react-router-dom";
import { VscArrowSmallRight } from "react-icons/vsc";
import { FaRegEye } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { MdCompareArrows } from "react-icons/md";
import { IoBedOutline } from "react-icons/io5";
import { PiBathtubLight } from "react-icons/pi";
import { LiaVectorSquareSolid } from "react-icons/lia";
import { TbParking } from "react-icons/tb";
const tabs = ["All", "Residentails", "Family", "Appartments", "Office Space"];


const places = [
    {
        id: 1,
        title: "Resort for Sell",
        category: "Residentails",
        image: "https://www.nomadicweekends.com/wp-content/uploads/2019/01/Udaipur-Rajasthan.jpg",
        beds: 4,
        baths: 3,
        area: "2400 Sq.ft",
        parking: 2,
        authorimg: "https://www.commonsupport.com/html/houlist/assets/images/feature/author-1.png",
        authorname: "Annette Black",
    },
    {
        id: 2,
        title: "Shop For Rent Euston Centre",
        category: "Family",
        image: "https://www.rajasthandriver.com/img/travel-info/667x445_city-udaipur.jpg",
        beds: 3,
        baths: 1,
        area: "800 Sq.ft",
        parking: 2,
        authorimg: "https://www.commonsupport.com/html/houlist/assets/images/feature/author-2.png",
        authorname: "Jhon Snow",
    },
    {
        id: 3,
        title: "Modern Villa For Rent",
        category: "Appartments",
        image: "https://res.cloudinary.com/dyiffrkzh/image/upload/c_fill,f_auto,fl_progressive.strip_profile,g_center,h_400,q_auto,w_700/v1694265121/bbj/tuytybnm2vqf1dcqhzeo.webp",
        beds: 5,
        baths: 4,
        area: "3200 Sq.ft",
        parking: 2,
        authorimg: "https://www.commonsupport.com/html/houlist/assets/images/feature/author-3.png",
        authorname: "Alex Duran",
    },
    {
        id: 4,
        title: "Fortune Condo Town",
        category: "Office Space",
        image: "https://www.asiaodysseytravel.com/images/asia-tours/india-tours/udaipur-city-palace-museum-700-11.jpg",
        beds: 3,
        baths: 2,
        area: "1800 Sq.ft",
        parking: 2,
        authorimg: "https://www.commonsupport.com/html/houlist/assets/images/feature/author-4.png",
        authorname: "Dominic isak",
    },
];
function PropertyApps() {
    const [activeTab, setActiveTab] = useState("All");
    const filteredData = activeTab === "All" ? places : places.filter((item) => item.category === activeTab);
    return (
        <div className="pt-30">
            <div className="bg-[#004274] pb-10">
                <div className="text-center pt-20">
                    <p className="text-lg font-normal text-white tracking-widest">Our Propertiest</p>
                    <h1 className="md:text-5xl font-bold text-3xl text-white">Featured <span className="font-light">Listings</span></h1>
                </div>
                <div className="pt-10">
                    <div className="flex flex-wrap justify-center gap-3 mb-6">
                        {tabs.map((tab) => (
                            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-8 py-2 rounded-md text-sm font-medium cursor-pointer transition ${activeTab === tab ? "bg-white text-[#FF8C35] shadow" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="p-6">
                        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                            {filteredData.map((item) => (
                                <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                                    <div className="relative">
                                        <div className="p-6 group">
                                            <img src={item.image} alt={item.title} className="h-90 w-full object-cover group-hover:scale-105 rounded-t-2xl transition duration-500" />
                                            <div className="absolute inset-0 flex items-center justify-center bg-white/40 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-400 ease-in-out"></div>
                                        </div>
                                        <span className="absolute top-12 right-8 bg-neutral-100 text-blue-700  hover:bg-orange-500 hover:text-white text-lg px-3 py-3 rounded-full cursor-pointer transition duration-300">
                                            <IoLocationOutline />
                                        </span>
                                        <span className="absolute top-28 right-8 bg-neutral-100 text-blue-700  hover:bg-orange-500 hover:text-white text-lg px-3 py-3 rounded-full cursor-pointer transition duration-300">
                                            <CiHeart />
                                        </span>
                                        <span className="absolute bottom-46 right-8 bg-neutral-100 text-blue-700  hover:bg-orange-500 hover:text-white text-lg px-3 py-3 rounded-full cursor-pointer transition duration-300">
                                            <MdCompareArrows />
                                        </span>
                                        <span className="absolute bottom-28 right-8 bg-neutral-100 text-blue-700  hover:bg-orange-500 hover:text-white text-lg px-3 py-3 rounded-full cursor-pointer transition duration-300">
                                            <FaRegEye />
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="flex gap-2 items-center ml-6 mt-2 ">
                                            <FaStar className="text-orange-500" />
                                            <span>5.0 (30 Reviews)</span>
                                        </div>
                                        <div>
                                            <h3 className="bg-orange-500 text-white text-sm px-3 py-1 mt-2 mr-2 rounded">{item.category}</h3>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-semibold text-2xl mb-3 text-[#004274] hover:text-[#FF8C35] transition duration-500">{item.title}</h3>
                                        <div className="flex justify-between text-xl text-gray-600 border border-gray-300 items-center p-3">
                                            <span className="flex gap-2 items-center text-[#004274]"><PiBathtubLight />{item.baths}</span>
                                            <span className="flex gap-2 items-center text-[#004274]"><IoBedOutline />{item.beds}</span>
                                            <span className="flex gap-2 items-center text-[#004274]"><LiaVectorSquareSolid />{item.area}</span>
                                            <span className="flex gap-2 items-center text-[#004274]"><TbParking />{item.parking}</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center pb-8">
                                        <div className="pl-6 pt-3 flex items-center gap-2">
                                            <img src={item.authorimg} alt="" className="hover:scale-115 transition duration-500 object-cover" />
                                            <h2 className="text-[#004274]">{item.authorname}</h2>
                                        </div>
                                        <div className="pr-8 pt-3 cursor-pointer">
                                            <h2 className="flex items-center gap-1 text-md text-[#004274] hover:text-[#FF8C35] transition-all hover:tracking-wider duration-500">View Details
                                                <span className="text-3xl font-light "><VscArrowSmallRight /></span>
                                            </h2>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex justify-center pt-5">
                    <Link to="/property">
                        <button className="border border-white text-lg text-white pt-2 pb-2 pr-6 pl-6 cursor-pointer rounded-md hover:bg-amber-600 hover:border-amber-600 transition duration-400">
                            View All Listing
                        </button>
                    </Link>
                </div>
            </div>

        </div>
    )
}
export { PropertyApps }