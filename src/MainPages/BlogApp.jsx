import React from "react";
import { IoPersonOutline } from "react-icons/io5";
import { CiCalendar } from "react-icons/ci";
import { IoIosArrowRoundForward } from "react-icons/io";
import { LuPlus } from "react-icons/lu";
import { motion } from "motion/react";
const posts = [
    {
        title: "Develop Relationships With Human Resource",
        date: "16 December, 2023",
        image: "https://storage.googleapis.com/stateless-www-justwravel-com/2018/02/Amer_Fort.jpg",
    },
    {
        title: "Ready Resort for Sell",
        date: "27 November, 2023",
        image: "https://cdn.rajasthanstudio.com/2024/04/fea-img.jpg.webp",
    },
    {
        title: "Luxury Apartment Building",
        date: "10 November, 2023",
        image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/12/5e/7f/cf.jpg",
    },
];

function BlogApp() {
    return (
        <div className="pt-22 md:pt-30 pb-20">
            <div className="container">
                <div className="flex flex-col xl:flex-row gap-4">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }} className="space-y-10 md:ml-5">
                        {posts.map((post) => (
                            <div key={post.title} className="bg-white rounded-xl shadow overflow-hidden group">
                                <div className="relative">
                                    <img src={post.image} alt="" className="w-full h-full md:w-full md:h-full object-cover scale-100 group-hover:scale-105 transition duration-500 " />
                                    <div className="absolute inset-0 flex items-center justify-center bg-white/20 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-300 ease-in-out"></div>
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-500 delay-110 ease-in-out"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <LuPlus className="bg-red-600 rounded-full text-4xl text-white cursor-pointer scale-0 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition duration-500 ease-in-out" />
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex gap-3 pt-5 pb-5">
                                        <div className="flex items-center gap-1 cursor-pointer">
                                            <IoPersonOutline className="text-lg text-[#FF8C35]" />
                                            <span className="hover:text-[#FF8C35] transition duration-300">
                                                Author
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1 cursor-pointer">
                                            <CiCalendar className="text-lg text-[#FF8C35]" />
                                            <span className="hover:text-[#FF8C35] transition duration-300">
                                                {post.date}
                                            </span>
                                        </div>
                                    </div>
                                    <h2 className="text-3xl font-semibold cursor-pointer text-[#004274] mb-4 hover:text-[#FF8C35] transition duration-500">
                                        {post.title}
                                    </h2>
                                    <p className="text-gray-600 leading-relaxed mb-4">
                                        Sed ut perspiciatis unde omnis iste natus error sit
                                        voluptatem accusantium doloremque laudantium, totam rem
                                        aperiam, eaque ipsa quae ab illo inventore veritatis et
                                        quasi architecto beatae vitae dicta sunt explicabo. Nemo
                                        enim ipsam voluptatem quia voluptas sit aspernatur aut
                                        odit aut fugit, sed quia consequuntur magni dolores eos
                                        qui ratione voluptatem sequi nesciunt. Neque porro
                                        quisquam est, qui dolorem.
                                    </p>
                                    <button className="text-blue-600 font-medium flex justify-center items-center hover:text-[#FF8C35] transition-all cursor-pointer ease-in-out hover:tracking-wider duration-300">
                                        Read More <IoIosArrowRoundForward className="text-xl ml-2" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }} className="bg-white p-6 rounded-xl shadow h-full">
                        <div className="p-6">
                            <h3 className="font-semibold mb-4">Search</h3>
                            <input type="text" placeholder="Search here..." className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-gray-500" />
                        </div>
                        <div className="p-6">
                            <img src="https://www.commonsupport.com/html/houlist/assets/images/news/news-author.png" alt="Owner" className="w-20 h-20 rounded-md mx-auto mb-4" />
                            <h4 className="font-semibold">John Cooper</h4>
                            <p className="text-sm text-gray-500 mb-4">Listing Owner</p>
                            <div>
                                <h6>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantiumt site be doloremque laudantium.</h6>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="font-semibold mb-4">Top Categories</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>Education (4)</li>
                                <li>Place (3)</li>
                                <li>Recreation (2)</li>
                                <li>Rent (6)</li>
                            </ul>
                        </div>
                        <div className="p-6">
                            <h3 className="font-semibold mb-4">Latest Listings</h3>
                            <div className="flex gap-4 mb-4">
                                <img src="https://www.commonsupport.com/html/houlist/assets/images/news/re-post-01.png" className="w-16 h-16 rounded-lg object-cover" alt="" />
                                <div>
                                    <p className="text-sm font-medium">Luxury Resort for Sell</p>
                                    <p className="text-xs text-gray-500">350,000</p>
                                </div>
                            </div>
                            <div className="flex gap-4 mb-4">
                                <img src="https://www.commonsupport.com/html/houlist/assets/images/news/re-post-02.png" className="w-16 h-16 rounded-lg object-cover" alt="" />
                                <div>
                                    <p className="text-sm font-medium">Modern Home</p>
                                    <p className="text-xs text-gray-500">220,000</p>
                                </div>
                            </div>
                            <div className="flex gap-4 mb-4">
                                <img src="https://www.commonsupport.com/html/houlist/assets/images/news/re-post-03.png" className="w-16 h-16 rounded-lg object-cover" alt="" />
                                <div>
                                    <p className="text-sm font-medium">Modern Home</p>
                                    <p className="text-xs text-gray-500">220,000</p>
                                </div>
                            </div>
                            <div className="flex gap-4 mb-4">
                                <img src="https://www.commonsupport.com/html/houlist/assets/images/news/re-post-04.png" className="w-16 h-16 rounded-lg object-cover" alt="" />
                                <div>
                                    <p className="text-sm font-medium">Modern Home</p>
                                    <p className="text-xs text-gray-500">220,000</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-4 mb-4 relative group">
                            <img src="https://www.commonsupport.com/html/houlist/assets/images/news/blog-button.png" className="w-full h-full rounded-lg object-cover" alt="" />
                            <div className="absolute inset-0 flex items-center justify-center bg-white/20 scale-0 opacity-0 group-hover:scale-105 group-hover:opacity-100 duration-300 ease-in-out"></div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export { BlogApp };
