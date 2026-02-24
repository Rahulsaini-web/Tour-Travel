import { Checkbox } from "@headlessui/react";
import React, { useState } from "react";
import { LuPhoneCall } from "react-icons/lu";
import { MdOutgoingMail } from "react-icons/md";
import { BsArrowRight } from "react-icons/bs";
import { motion } from "motion/react";

function ContactApp() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
        remember: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.remember) {
            localStorage.setItem("contactForm", JSON.stringify(formData));
        } else {
            localStorage.removeItem("contactForm");
        }

        alert("Data save successfully ✅");

        setFormData({
            name: "",
            email: "",
            message: "",
            remember: false,
        });
    };
    return (
        <div className="md:pt-30 pt-22 pb-20">
            <div className="container md:ml-10 ml-2">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }} className="">
                        <div className="md:mr-5 mb-5 overflow-hidden shadow-lg">
                            <img src="https://img.freepik.com/premium-photo/blond-female-customer-service-representative-is-consulting-clients-online-using-headset-sunny-office-call-center-concept_735658-711.jpg?semt=ais_hybrid&w=740&q=80" alt="" className="w-full h-80 object-cover object-center" />
                        </div>
                        <h1 className="text-3xl font-bold text-[#004274] pb-5">Lets talk!</h1>
                        <p className="text-md font-normal text-[#004274] pb-5">Quisque vitae volutpat leo. Cras scelerisque dignissim diam, nec auctor nisl pretium eu. Sed vulputate leo ac porta eleifend. Pellentesque semper convallis lacus,</p>
                        <div className="flex justify-left items-center mt-8 ">
                            <div className="bg-white shadow-lg w-22 h-22 flex justify-center items-center rounded-full">
                                <LuPhoneCall className="font-bold text-5xl text-[#FF8C35]" />
                            </div>
                            <div className="ml-5">
                                <h5 className="md:font-medium md:text-xl text-[#004274]">Call us</h5>
                                <a href="#" className="text-[#FF8C35] md:font-bold md:text-4xl">+12345 6987 231</a>
                            </div>
                        </div>
                        <div className="flex justify-left items-center mt-5 mb-5">
                            <div className="bg-white shadow-lg w-22 h-22 flex justify-center items-center rounded-full">
                                <MdOutgoingMail className="font-bold text-6xl text-[#2CACE2]" />
                            </div>
                            <div className="ml-5">
                                <h5 className="md:font-medium md:text-xl text-[#004274]">E-mail Address </h5>
                                <a href="" className="text-[#2CACE2] md:font-bold md:text-4xl hover:text-[#FF8C35] transition duration-300">info@yourmail.com</a>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }} className="">
                        <h1 className="md:text-3xl font-bold text-lg text-[#004274] pb-5">Send us a message</h1>
                        <p className="md:text-md font-normal text-[#004274] pb-5">Quisque vitae volutpat leo. Cras scelerisque dignissim diam, nec auctor nisl pretium eu. Sed vulputate leo ac porta eleifend. Pellentesque semper convallis lacus,</p>
                        <div>
                            <form onSubmit={handleSubmit}>
                                <div className="container">
                                    <div className="grid grid-cols-1 md:grid-cols-2">
                                        <input className="border border-gray-300 mt-2 focus:ring-1 focus:ring-gray-500 rounded-md p-5 outline-0 text-[rgb(52 62 97 / 40%)] text-md w-78 border-[rgb(0 0 0 / 10%)]" type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
                                        <input className="border border-gray-300 mt-2 focus:ring-1 focus:ring-gray-500 rounded-md p-5 outline-0 text-[rgb(52 62 97 / 40%)] text-md w-78 border-[rgb(0 0 0 / 10%)]" type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
                                    </div>
                                    <div className="grid grid-cols-1 mt-5">
                                        <textarea className="border border-gray-300 focus:ring-1 focus:ring-gray-500 rounded-lg p-5 h-40 justify-left items-left outline-0 text-[rgb(52 62 97 / 40%)] text-md w-full border-[rgb(0 0 0 / 10%)]" name="message" placeholder="Message" value={formData.message} onChange={handleChange}></textarea>
                                    </div>
                                    <div className="grid grid-cols-1">
                                        <div className="pt-10">
                                            <input className="p-5 checkBox cursor-pointer" type="checkbox" id="checkbox" name="remember" checked={formData.remember} onChange={handleChange} />
                                            <label htmlFor="#" className="text-[#343E61] font-normal text-lg ml-2">Save my name, email, and website in this browser for the next time I comment.</label>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1">
                                        <div className="pt-10">
                                            <button className="bg-[#FF8C35] text-white hover:bg-[#004274] transition duration-300 rounded-lg cursor-pointer text-xl text-center flex justify-center items-center pt-3 pb-3 ps-3 pe-5">
                                                Send Your Massage <BsArrowRight className="text-2xl mt-2 ml-2" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export { ContactApp }