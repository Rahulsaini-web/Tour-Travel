import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { BsWhatsapp } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

function Icons() {
    const navigate = useNavigate();

    return (
        <div className="fixed bottom-0 right-4 -translate-y-1/2 hidden md:flex flex-col gap-4 z-50">
            <button onClick={() => navigate("/contact")} className="w-11 h-11 bg-black text-white cursor-pointer rounded-full flex items-center justify-center hover:bg-gray-800 transition shadow-lg animate-bounce hover:animate-none">
                <FaPhoneAlt size={24} />
            </button>
            <button onClick={() => navigate("/")} className="w-11 h-11 bg-green-600 text-white cursor-pointer rounded-full flex items-center justify-center hover:bg-green-700 transition shadow-lg animate-bounce hover:animate-none">
                <BsWhatsapp size={24} />
            </button>
        </div>
    );
}

export { Icons };
