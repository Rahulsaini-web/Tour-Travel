import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
const tabs = ["All", "Houses", "Rent", "Condos", "Buy"];

const properties = [
    {
        id: 1,
        category: "Houses",
        title: "Sun Apartments",
        desc: "Nullam id nunc nec quam egestas suscipit eu.",
        image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/d3/88/82/caption.jpg?w=1200&h=-1&s=1",
    },
    {
        id: 2,
        category: "Houses",
        title: "Shop For Rent Eaton Centre",
        desc: "Nullam id nunc nec quam egestas suscipit eu.",
        image: "https://plus.unsplash.com/premium_photo-1661962428918-6a57ab674e23?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFqYXN0aGFufGVufDB8fDB8fHww",
    },
    {
        id: 3,
        category: "Rent",
        title: "Modern Villa For Rent",
        desc: "Nullam id nunc nec quam egestas suscipit eu.",
        image: "https://www.tourpackagejaisalmer.com/images/desert-night-camp.png",
    },
    {
        id: 4,
        category: "Rent",
        title: "Condo For Rent",
        desc: "Nullam id nunc nec quam egestas suscipit eu.",
        image: "https://gos3.ibcdn.com/2d322a7c6b7311ec8ff80a58a9feac02.jpg",
    },
    {
        id: 5,
        category: "Buy",
        title: "Apartment For Sale",
        desc: "Nullam id nunc nec quam egestas suscipit eu.",
        image: "https://countrysideresortsamsanddunes.com/wp-content/uploads/2020/07/DJI_0113-1024x576.jpg",
    },
    {
        id: 6,
        category: "Condos",
        title: "Ready Resort for Sell",
        desc: "Nullam id nunc nec quam egestas suscipit eu.",
        image: "https://media-cdn.tripadvisor.com/media/photo-s/22/b8/27/c4/desert-tulip-hotel-resort.jpg",
    },
    {
        id: 7,
        category: "Condos",
        title: "Modern Villa for Sell",
        desc: "Nullam id nunc nec quam egestas suscipit eu.",
        image: "https://pix10.agoda.net/hotelImages/287525/0/09642530c209028622e5a98902b18ce9.jpeg?ce=0&s=414x232",
    },
    {
        id: 8,
        category: "Buy",
        title: "Apartment For Sale",
        desc: "Nullam id nunc nec quam egestas suscipit eu.",
        image: "https://c.myholidays.com/blog/2024/1/11172_Jaisalmer%20at%20night.webp",
    },
    {
        id: 9,
        category: "Houses",
        title: "Eaton Centre Shop For Rent",
        desc: "Nullam id nunc nec quam egestas suscipit eu.",
        image: "https://tripxl.com/blog/wp-content/uploads/2025/05/Where-To-Stay-28.jpg",
    },
];
function GalleryApp() {
    const [activeTab, setActiveTab] = useState("All");
    const filteredData = activeTab === "All" ? properties : properties.filter((item) => item.category === activeTab);
    return (
        <>
            <section className="pt-30 pb-20 bg-gray-50">    
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {tabs.map((tab) => (
                            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-2 rounded-md text-sm font-medium transition ${activeTab === tab ? "bg-blue-900 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredData.map((item) => (
                            <div key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                                <div className="relative group">
                                    <img src={item.image} alt="" className="w-90 md:ml-5 mt-5 rounded-t-xl scale-100 group-hover:scale-105 transition duration-300 h-90 object-cover justify-center" />
                                    <div className="absolute inset-0 flex items-center justify-center bg-white/20 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 transition duration-300 ease-in-out"></div>
                                    <div className="absolute inset-0 flex items-center justify-center z-20">
                                        <div className="bg-red-600 text-white p-4 rounded-full cursor-pointer opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <CiSearch className="text-2xl" />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-blue-900 mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
export { GalleryApp }