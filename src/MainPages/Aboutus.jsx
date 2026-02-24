import React from "react";
import { PiArrowBendDownRightBold } from "react-icons/pi";
import { MdOutlineBed } from "react-icons/md";
import { PiBathtubBold } from "react-icons/pi";
import { TbParking } from "react-icons/tb";
import { LiaVectorSquareSolid } from "react-icons/lia";
import { TbHome } from "react-icons/tb";
import { TbHomeDollar } from "react-icons/tb";
import { TbHomeCheck } from "react-icons/tb";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { TfiQuoteRight } from "react-icons/tfi";
import { FaStar } from "react-icons/fa";
import { IoPersonOutline } from "react-icons/io5";
import { CiCalendar } from "react-icons/ci";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaRegEye } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";
import { BsArrowLeft } from "react-icons/bs";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { motion } from "motion/react";

const places = [
    {
        title: "Lara Toretto",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam unde, magni illum a minus quasi quae eligendi adipisci quisquam in tenetur.",
        content: "CEO",
    },
    {
        title: "Sam Toretto",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam unde, magni illum a minus quasi quae eligendi adipisci quisquam in tenetur.",
        content: "Ex CEO",
    },
    {
        title: "Alex Hobbs",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam unde, magni illum a minus quasi quae eligendi adipisci quisquam in tenetur.",
        content: "Manager",
    },
    {
        title: "Brian Pablo",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam unde, magni illum a minus quasi quae eligendi adipisci quisquam in tenetur.",
        content: "Product Manager",
    },
];
const blogs = [
    {
        id: 1,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSov4JFbVDW3OADDX3_ftXLHYfMl6GfV7Z12g&s",
        date: "11 September, 2022",
        title: "Develop Relationships With Human Resource Adipiscing.",
    },
    {
        id: 2,
        image: "https://rajasthancab.b-cdn.net/uploads/blog/1744708791-blog-image.webp",
        date: "22 September, 2022",
        title: "Relationships With this Consectetur Resource.",
    },
    {
        id: 3,
        image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/12/5e/7f/cf.jpg",
        date: "20 September, 2022",
        title: "Sevelop Relationships Human Resource Amet Consectetur.",
    },
];

function Aboutus() {
    return (
        <div className="md:pt-30 pt-21">
            <div className="container grid lg:grid-cols-2 gap-12 sm:grid-cols-1 pb-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }} className="">
                    <div className="md:ml-10 overflow-hidden shadow-lg">
                        <img src="https://s7ap1.scene7.com/is/image/incredibleindia/gaitore-jaipur-rajasthan-1-attr-nearby?qlt=82&ts=1742194269699" alt="" className="w-full h-150 object-cover object-center" />
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}>
                    <p className="font-normal text-lg text-[#004274]">About</p>
                    <h2 className="md:text-4xl text-2xl font-bold text-blue-900">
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
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full bg-pink-50 flex items-center justify-center shadow-sm">
                                <MdOutlineBed className="text-[#004274]" size={24} />
                            </div>
                            <p className="mt-4 font-semibold text-[#004274]">3 Bedrooms</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full bg-pink-50 flex items-center justify-center shadow-sm">
                                <PiBathtubBold className="text-[#004274]" size={24} />
                            </div>
                            <p className="mt-4 font-semibold text-[#004274]">3 Bathrooms</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full bg-pink-50 flex items-center justify-center shadow-sm">
                                <TbParking className="text-[#004274]" size={24} />
                            </div>
                            <p className="mt-4 font-semibold text-[#004274]">1 Car Parking</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full bg-pink-50 flex items-center justify-center shadow-sm">
                                <LiaVectorSquareSolid className="text-[#004274]" size={24} />
                            </div>
                            <p className="mt-4 font-semibold text-[#004274]">Square Ft</p>
                        </div>
                    </div>
                </motion.div>
            </div>
            <div className=" bg-[#FFF5F5] pt-10 pb-20">
                <div className="text-center">
                    <p className="text-lg font-normal text-[#004274] tracking-widest">Our Services</p>
                    <h1 className="md:text-5xl text-3xl font-bold text-[#004274]">Our Main <span className="font-light">Focus</span></h1>
                </div>
                <div className="container mx-auto px-4 pt-20">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="relative bg-white rounded-t-full p-8 min-h-95 text-center shadow-md">
                            <div className="flex justify-center mb-6 ml-25 bg-[#FF8C35] rounded-full w-30">
                                <TbHome className="text-5xl text-white h-30 transition-transform duration-300 hover:scale-110" />
                            </div>
                            <h1 className="text-2xl font-bold mb-3 hover:text-[#FF8C35] transition duration-300 cursor-pointer">Buy a home</h1>
                            <p className="text-gray-600 text-base">
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.
                            </p>
                        </div>
                        <div className="relative bg-white rounded-t-full p-8 min-h-95 text-center shadow-md">
                            <div className="flex justify-center mb-6  ml-25 bg-[#2CACE2] rounded-full w-30">
                                <TbHomeDollar className="text-5xl text-white h-30 transition-transform duration-300 hover:scale-110" />
                            </div>
                            <h1 className="text-2xl font-bold mb-3 hover:text-[#FF8C35] transition duration-300 cursor-pointer">Rent a home</h1>
                            <p className="text-gray-600 text-base">
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.
                            </p>
                        </div>
                        <div className="relative bg-white rounded-t-full p-8 min-h-95 text-center shadow-md">
                            <div className="flex justify-center mb-6 ml-25 bg-[#004274] rounded-full w-30">
                                <TbHomeCheck className="text-5xl text-white h-30 transition-transform duration-300 hover:scale-110" />
                            </div>
                            <h1 className="text-2xl font-bold mb-3 hover:text-[#FF8C35] transition duration-300 cursor-pointer">Sell a home</h1>
                            <p className="text-gray-600 text-base">
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="pt-20">
                <div className="text-center">
                    <p className="text-xl font-normal text-[#004274] tracking-widest">Expertise Is Here</p>
                    <h1 className="md:text-5xl text-3xl font-bold text-[#004274]">Our Exclusive <span className="font-light">Agetns</span></h1>
                </div>
                <div className="container pt-20 md:ml-10 pb-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        <div className="bg-white m-2 overflow-hidden shadow-md hover:shadow-xl transition duration-300 group">
                            <div className="relative overflow-hidden">
                                <div className="group relative">
                                    <img src="https://www.commonsupport.com/html/houlist/assets/images/team/team-01.png" alt="" className="w-full h-100 scale-100 group-hover:scale-105 duration-300 object-cover" />
                                    <div className="absolute inset-0 flex items-center justify-center bg-white/20 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-300 ease-in-out pointer-events-none"></div>
                                    <div className="absolute top-45 left-14 md:left-18 -translate-y-1/2 flex justify-center">
                                        <div className="bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaInstagram className="text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 left-28 md:left-32 -translate-y-1/2 flex justify-center">
                                        <div className="bg-blue-600 text-white hover:bg-blue-900 group p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaLinkedin className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center">
                                        <div className="bg-blue-600 text-white hover:bg-blue-800 group p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaFacebookF className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 right-28 md:right-32 -translate-y-1/2 flex justify-center">
                                        <div className="bg-blue-600 text-white hover:bg-blue-900 group p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaTwitter className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 right-14 md:right-18 -translate-y-1/2 flex justify-center">
                                        <div className="bg-red-600 text-white p-3 hover:bg-red-800 group rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaPinterest className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                </div>

                            </div>
                            <div className="p-6 text-center">
                                <h2 className="text-xl font-bold text-gray-800 cursor-pointer hover:text-orange-500 transition">Vinnay Duya</h2>
                                <p className="text-orange-500 text-sm mb-4">Ex Advisor</p>
                                <div className="flex justify-center gap-4">
                                    <button className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-blue-700 transition">
                                        <FaEnvelope />
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-blue-700 transition">
                                        <FaPhoneAlt />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white m-2 overflow-hidden shadow-md hover:shadow-xl transition duration-300 group">
                            <div className="relative overflow-hidden">
                                <div className="group relative">
                                    <img src="https://www.commonsupport.com/html/houlist/assets/images/team/team-02.png" alt="" className="w-full scale-100 group-hover:scale-105 h-100 duration-300 object-cover" />
                                    <div className="absolute inset-0 flex items-center justify-center bg-white/20 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-300 ease-in-out"></div>
                                    <div className="absolute top-45 left-14 md:left-18 -translate-y-1/2 flex justify-center">
                                        <div className="bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaInstagram className="text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 left-28 md:left-32 -translate-y-1/2 flex justify-center">
                                        <div className="bg-blue-600 text-white hover:bg-blue-900 group p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaLinkedin className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center">
                                        <div className="bg-blue-600 text-white hover:bg-blue-800 group p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaFacebookF className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 right-28 md:right-32 -translate-y-1/2 flex justify-center">
                                        <div className="bg-blue-600 text-white hover:bg-blue-900 group p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaTwitter className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 right-14 md:right-18 -translate-y-1/2 flex justify-center">
                                        <div className="bg-red-600 text-white p-3 hover:bg-red-800 group rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaPinterest className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 text-center">
                                <h2 className="text-xl font-bold text-gray-800 cursor-pointer hover:text-orange-500 transition">Jane Cooper</h2>
                                <p className="text-orange-500 text-sm mb-4">Brocker & Advisor</p>
                                <div className="flex justify-center gap-4">
                                    <button className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-blue-700 transition">
                                        <FaEnvelope />
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-blue-700 transition">
                                        <FaPhoneAlt />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white m-2 overflow-hidden shadow-md hover:shadow-xl transition duration-300 group">
                            <div className="relative overflow-hidden">
                                <div className="group relative">
                                    <img src="https://www.commonsupport.com/html/houlist/assets/images/team/team-03.png" alt="" className="w-full h-100 scale-100 group-hover:scale-105 duration-300 object-cover" />
                                    <div className="absolute inset-0 flex items-center justify-center bg-white/20 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-300 ease-in-out"></div>
                                    <div className="absolute top-45 left-14 md:left-18 -translate-y-1/2 flex justify-center">
                                        <div className="bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaInstagram className="text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 left-28 md:left-32 -translate-y-1/2 flex justify-center">
                                        <div className="bg-blue-600 text-white hover:bg-blue-900 group p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaLinkedin className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center">
                                        <div className="bg-blue-600 text-white hover:bg-blue-800 group p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaFacebookF className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 right-28 md:right-32 -translate-y-1/2 flex justify-center">
                                        <div className="bg-blue-600 text-white hover:bg-blue-900 group p-3 rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaTwitter className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute top-45 right-14 md:right-18 -translate-y-1/2 flex justify-center">
                                        <div className="bg-red-600 text-white p-3 hover:bg-red-800 group rounded-full cursor-pointer z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaPinterest className="text-gray-300 group-hover:text-white" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 text-center">
                                <h2 className="text-xl font-bold text-gray-800 cursor-pointer hover:text-orange-500 transition">Jon Kayno</h2>
                                <p className="text-orange-500 text-sm mb-4">CEO & Director</p>
                                <div className="flex justify-center gap-4">
                                    <button className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-blue-700 transition">
                                        <FaEnvelope />
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-blue-700 transition">
                                        <FaPhoneAlt />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container pt-30 pb-10">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }} className="">
                        <div className="text-left mx-5">
                            <p className="text-lg font-normal text-[#004274] tracking-[5px]">Our Testimonial</p>
                            <h1 className="md:text-5xl text-3xl pt-2 font-extrabold text-[#004274]">What Our Client <span className="font-light">Says</span></h1>
                        </div>
                        <div className="pb-10 pt-20">
                            <div className="mx-5 bg-[#004274] text-white w-20 h-20 rounded-full items-center justify-center p-6">
                                <TfiQuoteRight className="text-3xl font-bold" />
                            </div>
                            <div className="mt-5">
                                <Swiper
                                    slidesPerView={1}
                                    spaceBetween={5}
                                    loop={true}
                                    autoplay={{ delay: 4500, disableOnInteraction: false, }}
                                    navigation={{
                                        nextEl: ".swiper-button-next-custom",
                                        prevEl: ".swiper-button-prev-custom",
                                    }}
                                    breakpoints={{
                                        0: { slidesPerView: 1 },
                                        640: { slidesPerView: 1 },
                                        1024: { slidesPerView: 1 },
                                    }}
                                    modules={[Autoplay, Navigation]}>
                                    {places.map((place, index) => (
                                        <SwiperSlide key={index}>
                                            <div className="mx-2">
                                                <div className="sm:ml-4 mt-2 sm:mt-0">
                                                    <div className="flex gap-2 pt-2 pb-5 justify-left">
                                                        <FaStar className="text-[#FF8C35]" />
                                                        <FaStar className="text-[#FF8C35]" />
                                                        <FaStar className="text-[#FF8C35]" />
                                                        <FaStar className="text-[#FF8C35]" />
                                                        <FaStar className="text-[#FF8C35]" />
                                                    </div>
                                                    <p className="text-left text-xl leading-8 font-medium text-[#004274] mt-2">
                                                        {place.text}
                                                    </p>
                                                    <h2 className="text-xl font-normal mt-5 text-left text-[#004274]">
                                                        {place.title}
                                                    </h2>
                                                    <p className="text-left text-orange-500">
                                                        {place.content}
                                                    </p>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                                <div className="flex gap-3 justify-center pt-6">
                                    <button className="swiper-button-prev-custom w-10 h-10 border-0 bg-white rounded-md shadow-sm flex items-center justify-center hover:bg-orange-500 transition duration-300 hover:text-white">
                                        <BsArrowLeft />
                                    </button>
                                    <button className="swiper-button-next-custom w-10 h-10 border-0 bg-white rounded-md shadow-sm flex items-center justify-center hover:bg-orange-500 transition duration-300 hover:text-white">
                                        <BsArrowRight />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }} className="">
                        <div className="md:ml-10 overflow-hidden shadow-lg">
                            <img src="https://static.justwravel.com/images/cgnfe1hd/production/6335207ad4438190ad3596b513a68a60b05410d1-1280x720.webp?fm=webp" alt="" className="w-full h-140 object-cover" />
                        </div>
                    </motion.div>
                </div>
            </div>
            <div className="pt-20 pb-20">
                <div className="text-center">
                    <p className="text-lg font-medium text-[#004274]">What's New Trending</p>
                    <h1 className="md:text-5xl text-3xl font-extrabold text-[#004274]">Latest Blog <span className="font-light">& Posts</span></h1>
                </div>
                <div className="container pt-15 md:ml-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map((blog) => (
                            <div key={blog.id} className="bg-white rounded-xl overflow-hidden shadow-lg duration-300 group">
                                <div className="relative">
                                    <img src={blog.image} alt="" className="w-full h-90 object-cover scale-100 group-hover:scale-105 transition duration-300" />
                                    <div className="absolute inset-0 flex items-center justify-center bg-white/40 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-300 ease-in-out"></div>
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-300 delay-150 ease-in-out"></div>
                                    <div className="absolute inset-0 flex items-center justify-center z-20">
                                        <div className="bg-red-600 text-white p-4 rounded-full cursor-pointer opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out">
                                            <FaRegEye className="text-2xl" />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex gap-4 text-sm text-gray-500 mb-3 cursor-pointer">
                                        <IoPersonOutline className="text-lg -mr-3 text-[#FF8C35]" /><span className="hover:text-[#FF8C35] transition duration-300">Author</span>
                                        <CiCalendar className="text-lg -mr-3 text-[#FF8C35]" /><span className="hover:text-[#FF8C35] transition duration-300">{blog.date}</span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-[#FF8C35] transition duration-300">
                                        {blog.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                                        Commodi, esse.
                                    </p>
                                    <a href="blogapp" className="inline-flex text-center text-lg justify-center items-center gap-1 text-blue-600 font-semibold hover:text-[#FF8C35] transition-all duration-500 ease-in-out hover:tracking-wider">
                                        Read More <IoIosArrowRoundForward className="text-xl font-medium" />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
export { Aboutus }