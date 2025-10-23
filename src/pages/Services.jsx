import React from 'react';
import { FaLightbulb, FaUserMd } from 'react-icons/fa';

const Services = () => {
    return (
        <div className='w-11/12 mx-auto'>
            <section className="bg-emerald-200 py-10 my-10">
                <div className="container mx-auto px-4">
                    <h3 className="text-2xl font-bold text-center text-white mb-5">
                        Essential Winter Care Tips 💡
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div
                            className="bg-white p-8 rounded-xl shadow-xl border-b-4 border-[#A3C1AD] flex flex-col items-center text-center space-y-4 
                                       transform hover:scale-105 transition-transform duration-300"
                        >
                            <div className="text-5xl text-[#B87373] mb-4">
                                <FaLightbulb />
                            </div>
                            <h4 className="text-2xl font-bold text-gray-700">Check Paws Daily</h4>
                            <p className="text-gray-500 mt-2 text-lg leading-relaxed">
                                Road salt and ice can cause cracks and irritation. Wipe paws after every walk and apply protective balm.
                            </p>
                        </div>

                        <div
                            className="bg-white p-8 rounded-xl shadow-xl border-b-4 border-[#A3C1AD] flex flex-col items-center text-center space-y-4 
                                       transform hover:scale-105 transition-transform duration-300"
                        >
                            <div className="text-5xl text-[#B87373] mb-4">
                                <FaLightbulb />
                            </div>
                            <h4 className="text-2xl font-bold text-gray-700">Monitor Indoor Temperature</h4>
                            <p className="text-gray-500 mt-2 text-lg leading-relaxed">
                                Ensure your heating system keeps the house warm, especially for elderly or short-haired pets. Avoid drafts.
                            </p>
                        </div>

                        <div
                            className="bg-white p-8 rounded-xl shadow-xl border-b-4 border-[#A3C1AD] flex flex-col items-center text-center space-y-4 
                                       transform hover:scale-105 transition-transform duration-300"
                        >
                            <div className="text-5xl text-[#B87373] mb-4">
                                <FaLightbulb />
                            </div>
                            <h4 className="text-2xl font-bold text-gray-700">Provide Warm Bedding</h4>
                            <p className="text-gray-500 mt-2 text-lg leading-relaxed">
                                Switch out light beds for thick, orthopedic, or heated pet beds to conserve body heat during cold nights.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;