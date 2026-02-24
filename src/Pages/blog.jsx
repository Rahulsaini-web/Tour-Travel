import React from "react";
import { Link } from "react-router-dom";
import { IoPersonOutline } from "react-icons/io5";
import { CiCalendar } from "react-icons/ci";
import { IoIosArrowRoundForward } from "react-icons/io";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "motion/react";

import "swiper/css";
import "swiper/css/autoplay";

const blogs = [
  {
    id: 1,
    img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/d3/88/82/caption.jpg?w=1200&h=-1&s=1",
    date: "11 September, 2022",
    title: "Relationships With this Develop Ships Resource.",
  },
  {
    id: 2,
    img: "https://rajasthancab.b-cdn.net/uploads/blog/1744708791-blog-image.webp",
    date: "21 September, 2022",
    title: "Sevelop Relationships Human Resource With Man.",
  },
  {
    id: 3,
    img: "https://media.tacdn.com/media/attractions-splice-spp-674x446/12/5e/7f/cf.jpg",
    date: "25 September, 2022",
    title: "Develop Relationships With Human Resource.",
  },
];

function BlogsApp() {
  return (
    <section className="py-20 bg-[#F7F9FC]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }} className="w-full lg:w-1/2">
            <p className="uppercase tracking-widest text-[#004274] font-semibold mb-3">
              What's New Trending
            </p>
            <h2 className="md:text-5xl text-3xl font-bold text-[#004274] leading-tight">
              Latest Blog <span className="font-light">& Posts</span>
            </h2>
            <p className="text-gray-600 mt-10 mb-8 text-lg max-w-lg">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
            <Link to="/blog" className="inline-block bg-[#FF8C35] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#004274] transition duration-300">
              View All Blogs →
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }} className="w-full lg:w-1/2">
            <Swiper
              slidesPerView={1}
              spaceBetween={20}
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                1024: {
                  slidesPerView: 2,
                },
              }}
              modules={[Autoplay]} className="w-full">
              {blogs.map((blog) => (
                <SwiperSlide key={blog.id}>
                  <div className="bg-white rounded-xl overflow-hidden shadow-lg w-full h-full transition duration-300 group">
                    <div className="relative group">
                      <img src={blog.img} alt="" className="w-full h-80 object-cover scale-100 group-hover:scale-105 transition duration-300" />
                      <div className="absolute inset-0 flex items-center justify-center bg-white/40 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-300 ease-in-out"></div>
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-300 delay-150 ease-in-out"></div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <IoPersonOutline className="text-[#FF8C35]" />
                        <span className="hover:text-[#FF8C35] transition cursor-pointer text-md">
                          Author
                        </span>
                        <CiCalendar className="text-[#FF8C35]" />
                        <span className="hover:text-[#FF8C35] transition cursor-pointer text-md">
                          {blog.date}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-[#004274] hover:text-[#FF8C35] transition cursor-pointer mb-2">
                        {blog.title}
                      </h3>
                      <p className="text-[#004274] text-md mb-4">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      </p>
                      <Link to="/blog" className="inline-flex items-center gap-1 font-bold text-[#004274] hover:text-[#FF8C35] transition-all duration-500 hover:tracking-wider">
                        Read More
                        <IoIosArrowRoundForward className="text-2xl" />
                      </Link>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export { BlogsApp };
