import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
const places = [
    {
        title: "Jaipur, Rajasthan",
        time: "4 Hours Away",
        img: "https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577",
    },
    {
        title: "Bikaner, Rajasthan",
        time: "5 Hours Away",
        img: "https://media.istockphoto.com/id/106392539/photo/courtyard-junagarh-fort-in-bikaner-rajasthan-india.jpg?s=612x612&w=0&k=20&c=JVSGg_TAB9RwiKIV_ZZli16ihu8ec85v0IK4UR8J864=",
    },
    {
        title: "Jodhpur, Rajasthan",
        time: "6 Hours Away",
        img: "https://s7ap1.scene7.com/is/image/incredibleindia/2-mehrangarh-fort-jodhpur-rajasthan-city-hero?qlt=82&ts=1726660925514",
    },
    {
        title: "Jaisalmer, Rajasthan",
        time: "5 Hours Away",
        img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/78/36/7c/caption.jpg?w=1200&h=-1&s=1",
    },
    {
        title: "Udaipur, Rajasthan",
        time: "6 Hours Away",
        img: "https://images.pexels.com/photos/17831363/pexels-photo-17831363/free-photo-of-city-palace-in-udaipur.jpeg",
    },
];

function SwiperApp() {
    return (
        <div className="pt-20">
            <div className="text-center">
                <p className="text-blue-600 tracking-widest md:text-2xl text-md">Who We Are</p>
                <h2 className="md:text-5xl text-3xl text-blue-800 font-semibold">
                    Find Places To<br/><span className="font-light">Stay Nearby</span>
                </h2>
            </div>
            <div className="mt-10">
                <Swiper
                    slidesPerView={3}
                    spaceBetween={30}
                    loop = {true}
                    autoplay={{delay: 7500,disableOnInteraction: false,}}
                    pagination={{clickable: true,}}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    modules={[Autoplay, Pagination]}>
                    {places.map((place, index) => (
                        <SwiperSlide className="" key={index}>
                            <div className="pb-5 mb-10 flex flex-col sm:flex-row justify-center items-center text-center sm:text-left">
                                <img src={place.img} alt={place.title} className="rounded-full ml-5 w-50 h-50 sm:w-60 sm:h-60 md:w-24 md:h-24 object-cover"/>
                                <div className="sm:ml-4 mt-2 sm:mt-0">
                                    <h2 className="text-lg font-semibold">
                                        {place.title}
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        {place.time}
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
export { SwiperApp };
