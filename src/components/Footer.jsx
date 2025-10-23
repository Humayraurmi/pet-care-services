import React from 'react';
// Note: Link component should be imported from 'react-router-dom' in a React Router project
import { Link } from 'react-router'; 
import { FaFacebook, FaTwitter, FaInstagram, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
    return (

        <footer className="footer p-10 bg-gray-800 text-white shadow-inner">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

                <aside className="flex flex-col space-y-4"> 

                    <Link to="/" className="text-3xl font-bold text-white">
                        <span className="text-[#B87373]">Warm</span>Paws
                    </Link>

                    <p className="text-gray-400 text-sm">
                        Your cozy winter companion for pet care, ensuring every wag is warm and happy.
                    </p>

                    <div className="flex gap-4 pt-2">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" 
                           className="text-white hover:text-[#B87373] transition duration-200">
                            <FaFacebook className="w-6 h-6" />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" 
                           className="text-white hover:text-[#B87373] transition duration-200">
                            <FaTwitter className="w-6 h-6" />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                           className="text-white hover:text-[#B87373] transition duration-200">
                            <FaInstagram className="w-6 h-6" />
                        </a>
                    </div>
                </aside>

                <nav className="space-y-2">
                    <h6 className="footer-title text-lg text-white mb-4">Contact Us</h6>
                    <div className="flex items-center space-x-2 text-gray-400">
                        <FaPhone className="text-[#A3C1AD]" />
                        <a href="tel:+880123456789" className="link link-hover hover:text-[#A3C1AD]">+880 123 456 789</a>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-400">
                        <MdEmail className="text-[#A3C1AD]" />
                        <a href="mailto:info@warmpaws.com" className="link link-hover hover:text-[#A3C1AD]">info@warmpaws.com</a>
                    </div>
                    <div className="flex items-start space-x-2 text-gray-400">
                        <FaMapMarkerAlt className="text-[#A3C1AD] mt-1 flex-shrink-0" />
                        <p>123 Winter Street, Cozy City, Dhaka 1200</p>
                    </div>
                </nav>


                <nav className="flex flex-col space-y-2">
                    <h6 className="footer-title text-lg text-white mb-4">Legal</h6>
                    <Link to="/privacy-policy" className="link link-hover text-gray-400 hover:text-[#A3C1AD]">Privacy Policy</Link>
                    <Link to="/terms-of-service" className="link link-hover text-gray-400 hover:text-[#A3C1AD]">Terms of Service</Link>
                    <Link to="/cookie-policy" className="link link-hover text-gray-400 hover:text-[#A3C1AD]">Cookie Policy</Link>
                </nav>
            </div>


            <div className="border-t border-gray-700 mt-8 pt-6 text-center w-full">
                <p className="text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} WarmPaws – All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;