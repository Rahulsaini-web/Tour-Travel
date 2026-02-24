import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Mousewheel } from "swiper/modules";
import { BsArrowRight } from "react-icons/bs";
import { BsArrowLeft } from "react-icons/bs";
import { motion } from "motion/react";

import "swiper/css";
import "swiper/css/navigation";

function ShowcastApp() {
    return (
        <section className="w-full pt-30 pb-20">
            <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }} className="h-80 sm:h-full lg:h-full">
                        <img src="https://www.tourmyindia.com/states/rajasthan/image/jaipur-banner.jpg" alt="" className="w-full h-full object-cover" />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }} className="p-6 sm:p-10 sm:pt-20 relative">
                        <p className="text-sm tracking-widest text-gray-500 uppercase mb-2">
                            Our Showcase
                        </p>
                        <h2 className="text-3xl sm:text-5xl font-bold text-blue-900 mb-10 relative inline-block">
                            Sold Properties
                        </h2>
                        <Swiper
                            direction="vertical"
                            slidesPerView={2}
                            spaceBetween={30}
                            loop={true}
                            autoplay={{ delay: 4500, disableOnInteraction: false, }}
                            mousewheel={true}
                            navigation={{
                                nextEl: ".swiper-button-next-custom",
                                prevEl: ".swiper-button-prev-custom",
                            }}
                            modules={[Autoplay, Navigation, Mousewheel]} className="h-90">
                            <SwiperSlide>
                                <div>
                                    <h3 className="text-3xl font-semibold text-blue-900">
                                        Nimes Rd | Los Angeles
                                    </h3>
                                    <p className="text-3xl font-bold text-orange-500 mt-1">
                                        $150,000,000
                                    </p>
                                    <p className="text-lg text-gray-600 mt-2">
                                        Authentic Italian village encompassing the largest assemblage
                                        in Beverly Park. On over nine acres, accessed by its own street.
                                    </p>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div>
                                    <h3 className="text-3xl font-semibold text-blue-900">
                                        67 Beverly Park Ct | Beverly Hills
                                    </h3>
                                    <p className="text-3xl font-bold text-orange-500 mt-1">
                                        $160,000,000
                                    </p>
                                    <p className="text-lg text-gray-600 mt-2">
                                        Authentic Italian village encompassing the largest assemblage
                                        in Beverly Park. On over nine acres, accessed by its own street.
                                    </p>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div>
                                    <h3 className="text-3xl font-semibold text-blue-900">
                                        Holmby Hills | Los Angeles
                                    </h3>
                                    <p className="text-3xl font-bold text-orange-500 mt-1">
                                        $125,000,000
                                    </p>
                                    <p className="text-lg text-gray-600 mt-2">
                                        Exclusive estate with world-class amenities and private access.
                                    </p>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                        <div className="flex gap-3 mt-6">
                            <button className="swiper-button-prev-custom w-10 h-10 border-0 bg-white rounded-md shadow-sm flex items-center justify-center hover:bg-orange-500 transition duration-300 hover:text-white">
                                <BsArrowLeft />
                            </button>
                            <button className="swiper-button-next-custom w-10 h-10 border-0 bg-white rounded-md shadow-sm flex items-center justify-center hover:bg-orange-500 transition duration-300 hover:text-white">
                                <BsArrowRight />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export { ShowcastApp }