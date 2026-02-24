import React from "react";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { BsArrowRight } from "react-icons/bs";
import { BsArrowLeft } from "react-icons/bs";

import "swiper/css";
import "swiper/css/pagination";

const places = [
    {
        title: "Lara Toretto",
        text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam,",
        content: "CEO",
        img: "https://bootstrapmade.com/content/demo/Invent/assets/img/person/person-f-6.webp",
    },
    {
        title: "Sam Toretto",
        text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, ",
        content: "Ex CEO",
        img: "https://bootstrapmade.com/content/demo/Invent/assets/img/person/person-m-1.webp",
    },
    {
        title: "Alex Hobbs",
        text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, ",
        content: "Manager",
        img: "https://bootstrapmade.com/content/demo/Invent/assets/img/person/person-m-2.webp",
    },
    {
        title: "Brian Pablo",
        text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, ",
        content: "Product Manager",
        img: "https://bootstrapmade.com/content/demo/Invent/assets/img/person/person-m-5.webp",
    },
];
function Testiminal() {
    return (
        <div className="pt-30 pb-10">
            <div className="bg-[#004274]">
                <div className="text-center pt-10">
                    <p className="text-lg font-normal text-white tracking-widest">Our Testimonial</p>
                    <h1 className="md:text-5xl font-bold text-3xl text-white">What Our Client <span className="font-light">Says</span></h1>
                </div>
                <div className="pb-10 pt-5">
                    <div className="mt-10">
                        <Swiper
                            slidesPerView={3}
                            spaceBetween={5}
                            loop={true}
                            autoplay={{ delay: 3500, disableOnInteraction: false, }}
                            navigation={{
                                nextEl: ".swiper-button-next-custom",
                                prevEl: ".swiper-button-prev-custom",
                            }}
                            breakpoints={{
                                0: { slidesPerView: 1 },
                                640: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                            }}
                            modules={[Autoplay, Navigation]}>
                            {places.map((place, index) => (
                                <SwiperSlide key={index}>
                                    <div className="mx-2 bg-[#00508d7c] rounded-lg pt-30 pb-6 px-4 text-center relative">
                                        <div className="absolute top-1 left-1/2 transform -translate-x-1/2">
                                            <img src={place.img} alt={place.title} className="rounded-full w-20 h-20 border-4 border-white" />
                                        </div>
                                        <div className="flex justify-center gap-1 mt-1">
                                            <FaStar className="text-white" />
                                            <FaStar className="text-white" />
                                            <FaStar className="text-white" />
                                            <FaStar className="text-white" />
                                            <FaStar className="text-white" />
                                        </div>
                                        <p className="text-white mt-5 text-md tracking-widest font-light">
                                            {place.text}
                                        </p>
                                        <h2 className="text-xl font-normal mt-4 text-white">
                                            {place.title}
                                        </h2>
                                        <p className="text-orange-400">
                                            {place.content}
                                        </p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <div className="flex justify-center gap-3 mt-6">
                            <button className="swiper-button-prev-custom w-10 h-10 border-0 bg-white rounded-md shadow-sm flex items-center justify-center hover:bg-orange-500 transition duration-300 hover:text-white">
                                <BsArrowLeft />
                            </button>
                            <button className="swiper-button-next-custom w-10 h-10 border-0 bg-white rounded-md shadow-sm flex items-center justify-center hover:bg-orange-500 transition duration-300 hover:text-white">
                                <BsArrowRight />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export { Testiminal }