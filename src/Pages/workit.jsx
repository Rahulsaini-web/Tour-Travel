import React from "react";

const steps = [
    {
        title: "Choose a Category",
        time: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        img: "https://img.freepik.com/free-photo/indian-men-resting-by-bonfire-with-their-camel_53876-47057.jpg?t=st=1768891865~exp=1768895465~hmac=9a318a9c561c29731811cc6cb455e45e5b226c4386328da0b783a9e16d3cae81&w=1060",
    },
    {
        title: "Find Real Estate",
        time: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        img: "https://img.freepik.com/free-photo/lake-jodhpur-rajasthan-india_53876-165304.jpg?t=st=1768894207~exp=1768897807~hmac=d33cde14a4e65df1c706694078c46c23df8a40e2660aaa8590fe5e4788cd6b5d&w=1060",
    },
    {
        title: "Take your Keys",
        time: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        img: "https://img.freepik.com/free-photo/old-city-coast-line-alanya_158595-6307.jpg?t=st=1768898204~exp=1768901804~hmac=83e673fb5593c4c38228fa1fa49bd4261faa67184b35c70816d56dae7b8fc688&w=1060",
    },
    {
        title: "Live Happily",
        time: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        img: "https://img.freepik.com/free-photo/majestic-religious-thai-landmark-with-many-buddha-statues-along-temple-walls_482257-126101.jpg?t=st=1768898298~exp=1768901898~hmac=673851772bc6335d368d046613c8d397a9d8715c06abbea9fb6249c7967b4347&w=1060",
    },
];

function WorkApp() {
    return (
        <div className="pt-30">
            <div className="text-center mb-16">
                <p className="md:text-lg md:font-normal text-[#004274] tracking-widest">
                    How it's works
                </p>
                <h1 className="md:text-5xl font-bold text-3xl text-[#004274]">
                    Follow Easy <span className="font-light">Steps</span>
                </h1>
            </div>
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {steps.map((step) => (
                        <div key={step} className="text-center transition-transform duration-300">
                            <div className="relative mx-auto mb-6 w-60 h-60 rounded-full overflow-hidden border-8 border-white shadow-lg">
                                <img src={step.img} alt="" className="w-full h-full object-cover transition-transform duration-300 ease-in-out scale-100 hover:scale-105" />
                            </div>
                            <h2 className="text-2xl font-bold text-[#004274] mb-2">
                                {step.title}
                            </h2>
                            <p className="text-gray-600 text-lg font-medium">
                                {step.time}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export { WorkApp };
