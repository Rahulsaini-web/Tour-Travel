import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { IoIosArrowRoundForward } from "react-icons/io";
import { PiMapPinThin } from "react-icons/pi";


import "swiper/css";
import "swiper/css/pagination";

const places = [
    {
        title: "Jodhpur",
        img: "https://jodhpurtourism.in/images/places-to-visit/headers/1-day-jodhpur-tour-packages-header-jodhpur-tourism.jpg.jpg",
    },
    {
        title: "Jaisalmer",
        img: "https://www.tourword.com/wp-content/uploads/2024/11/Popular-Tourist-Places-in-Jodhpur-A-Complete-Travel-Guide.webp",
    },
    {
        title: "Udaipur",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/City_Blue_Ramparts2.JPG/500px-City_Blue_Ramparts2.JPG",
    },
    {
        title: "Bikaner",
        img: "https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/168.jpg",
    },
];

function LocationApp() {
    return (
        <div className="pt-30 pb-10">
            <div className="text-center mb-10">
                <p className="text-blue-600 tracking-widest text-lg md:text-xl">
                    Find By Locations
                </p>
                <h1 className="md:text-5xl text-3xl text-blue-800 font-semibold">
                    Most popular <span className="font-light">cities</span>
                </h1>
            </div>
            <div className="max-w-7xl mx-auto px-4">
                <Swiper
                    slidesPerView={3}
                    spaceBetween={20}
                    loop={true}
                    autoplay={{
                        delay: 4500,
                        disableOnInteraction: false,
                    }}
                    pagination={{clickable: true,}}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    modules={[Autoplay , Pagination]}>
                    {places.map((place, index) => (
                        <SwiperSlide key={index}>
                            <div className="bg-white mb-14 rounded-t-2xl pb-5 shadow-md overflow-hidden group">
                                <div className="overflow-hidden">
                                    <img src={place.img} alt="" className="w-90 h-100 ml-5 mt-5 rounded-t-2xl object-cover transition-transform scale-100 group-hover:scale-105 duration-300" />
                                </div>
                                <div className="p-4 text-left flex justify-between">
                                    <div className="inline-flex items-center gap-2">
                                        <PiMapPinThin className="text-[#202C38] font-2xl" />
                                        <h2 className="text-xl font-medium text-[#202C38] cursor-pointer hover:text-[#FF8C35] transition-all duration-300">
                                            {place.title}
                                        </h2>
                                    </div>
                                    <p className="inline-flex items-center gap-1 cursor-pointer font-bold text-[#202C38] hover:text-[#FF8C35] transition-all duration-300 hover:tracking-wider">
                                        View More
                                        <IoIosArrowRoundForward className="text-2xl" />
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}

export { LocationApp };
