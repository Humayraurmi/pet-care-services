import React, { useState } from 'react';
import { FaDollarSign, FaStar, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import toast from 'react-hot-toast'; 

const PetDetailsCard = ({ services }) => {
    // ফর্মের স্টেট
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    // ডেটা লোড না হওয়া পর্যন্ত বা ত্রুটির জন্য সুরক্ষা
    if (!services || Object.keys(services).length === 0) {
        return (
            <div className="text-center py-20">
                <span className="loading loading-spinner loading-lg text-[#B87373]"></span>
                <p className="mt-4 text-gray-600">Loading service details...</p>
            </div>
        );
    }
    
    // JSON ডেটা Destructuring
    const { 
        serviceId, 
        serviceName, 
        price, 
        description, 
        image, 
        rating, 
        location, 
        duration,
        providerName,
    } = services;


    // --- Form Submission Handler ---
    const handleBookService = (e) => {
        e.preventDefault();

        // 1. Validation (ঐচ্ছিক)
        if (!name || !email) {
            toast.error("Please fill out both Name and Email fields.");
            return;
        }

        // 2. Success Toast
        toast.success(`Booking confirmed for ${serviceName}! We'll contact you at ${email}.`);
        
        // 3. Clear Form
        setName('');
        setEmail('');

        // Note: এখানে কোনো Backend Call দরকার নেই (Prompt অনুযায়ী)
    };

    // Rating Star Array
    const renderStars = (count) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(
                <FaStar 
                    key={i} 
                    className={`w-5 h-5 ${i < count ? 'text-amber-500' : 'text-gray-300'}`} 
                />
            );
        }
        return stars;
    };


    return (
        <div className="my-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* --- A. Service Details (2/3 width) --- */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                    <figure className="mb-6 rounded-xl overflow-hidden">
                        <img 
                            src={image} 
                            alt={serviceName} 
                            className="w-full h-96 object-cover transition-transform duration-500 hover:scale-105" 
                        />
                    </figure>

                    <h1 className="text-4xl font-extrabold text-[#B87373] mb-3">{serviceName}</h1>
                    
                    <div className="flex items-center space-x-6 text-gray-700 mb-6 border-b pb-4">
                        <div className="flex items-center space-x-1">
                            <FaMapMarkerAlt className="text-[#A3C1AD]" />
                            <span className="text-lg font-medium">{location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <FaCalendarAlt className="text-[#A3C1AD]" />
                            <span className="text-lg font-medium">{duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <FaStar className="text-amber-500" />
                            <span className="text-lg font-medium">{rating}</span>
                        </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Description</h3>
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">{description}</p>
                    
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                        <h4 className="text-xl font-bold text-gray-800 mb-2">Service Provider</h4>
                        <p className="text-gray-600 font-medium">Provided by: <span className="text-[#B87373]">{providerName}</span></p>
                    </div>
                </div>

                {/* --- B. Booking Form & Price (1/3 width) --- */}
                <div className="lg:col-span-1 space-y-8">
                    
                    {/* Price Card */}
                    <div className="bg-[#FFF8DC] p-8 rounded-2xl shadow-xl border-4 border-[#A3C1AD] text-center">
                        <p className="text-xl font-semibold text-gray-600 mb-2">Service Price</p>
                        <div className="flex items-center justify-center text-5xl font-extrabold text-[#B87373]">
                            <FaDollarSign className="w-8 h-8"/>
                            <span>{price}</span>
                        </div>
                        <div className="flex justify-center mt-3">
                            {renderStars(rating)}
                        </div>
                    </div>

                    {/* Book Service Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Book Your Service</h3>
                        
                        <form onSubmit={handleBookService} className="space-y-4">
                            
                            {/* Name Field */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Your Name</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    className="input input-bordered w-full"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Email Field */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Your Email</span>
                                </label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="input input-bordered w-full"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Book Now Button */}
                            <div className="form-control pt-4">
                                <button type="submit" className="btn bg-[#B87373] hover:bg-[#a36565] text-white text-lg font-bold border-0 shadow-lg">
                                    Book Now
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PetDetailsCard;