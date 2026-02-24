import React, { useState } from "react";
import { Link } from "react-router-dom";

function SellPropertyForm() {
    const [formData, setFormData] = useState({ title: "", location: "", propertyType: "", listingType: "Sell", squareFeet: "", bedrooms: "", bathrooms: "", acCount: "", price: "", description: "",});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Property Sell Data:", formData);
        alert("Property Submitted Successfully!");
    };

    return (
        <div className="bg-gray-50 flex justify-center items-center pt-30 pb-20">
            <form onSubmit={handleSubmit} className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-md space-y-5">
                <h2 className="text-3xl font-bold text-orange-600">Sell Your Property</h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block mb-1 font-medium">Property Title</label>
                        <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Luxury Villa / 2BHK Flat" className="w-full border p-2 rounded"/>
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Location</label>
                        <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="City, Area, Landmark" className="w-full border p-2 rounded"/>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block mb-1 font-medium">Property Type</label>
                        <select name="propertyType" value={formData.propertyType} onChange={handleChange} className="w-full border p-2 rounded cursor-pointer">
                            <option value="">Select Property Type</option>
                            <option>Apartment</option>
                            <option>House</option>
                            <option>Villa</option>
                            <option>Plot</option>
                            <option>Commercial</option>
                        </select>
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Listing Type</label>
                        <select name="listingType" value={formData.listingType} onChange={handleChange} className="w-full border p-2 rounded cursor-pointer">
                            <option>Sell</option>
                            <option>Rent</option>
                        </select>
                    </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                        <label className="block mb-1 font-medium">Square Feet</label>
                        <input type="number" name="squareFeet" value={formData.squareFeet} onChange={handleChange} className="w-full border p-2 rounded"/>
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Bedrooms</label>
                        <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} className="w-full border p-2 rounded"/>
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Bathrooms</label>
                        <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} className="w-full border p-2 rounded"/>
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">AC Count</label>
                        <input type="number" name="acCount" value={formData.acCount} onChange={handleChange} className="w-full border p-2 rounded"/>
                    </div>
                </div>
                <div>
                    <label className="block mb-1 font-medium">
                        Selling Price (₹)
                    </label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full border p-2 rounded"/>
                </div>
                <div>
                    <label className="block mb-1 font-medium">
                        Property Description
                    </label>
                    <textarea name="description" value={formData.description} onChange={handleChange} rows="4" className="w-full border p-2 rounded"/>
                </div>
                <Link to="/property">
                    <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-[#FF8C35] transition duration-200 cursor-pointer">
                        Submit Property
                    </button>
                </Link>
            </form>
        </div>
    );
}

export {SellPropertyForm};
