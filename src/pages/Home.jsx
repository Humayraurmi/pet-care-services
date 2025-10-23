import React, { useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { FaLightbulb, FaUserMd } from 'react-icons/fa';
import PetCard from '../components/petcard';

import { Swiper, SwiperSlide } from 'swiper/react'; 
import { Autoplay, Pagination, Navigation } from 'swiper/modules'; 

// ✅ Swiper CSS (যদি আপনার অ্যাপের main CSS এ না থাকে)
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// ----------------------------------------------------------------
// --- A. Swiper Slider Data ---
// ----------------------------------------------------------------

const NEW_BG_IMAGE = "https://www.statefarm.com/content/dam/sf-library/en-us/secure/legacy/simple-insights/pet-winter-safety-tips.jpg";
const New = "https://vet.uga.edu/wp-content/uploads/2025/01/AdobeStock_314342216-scaled.jpeg";
const NEW2 = "https://www.metlifepetinsurance.com/content/dam/metlifecom/us/metlifepetinsurance/images/winter-weather-pet-care-tips-metlife-pet-insurance-min.webp"
const heroSlides = [
    { 
        id: 1, 
        text: "Keep Your Furry Friends Warm This Winter!", 
        image: NEW_BG_IMAGE 
    },
    { 
        id: 2, 
        text: "Paw Safety First: Specialized Paw Balms for Ice & Salt.", 
        image: New 
    },
    { 
        id: 3, 
        text: "Snuggle Season: Boarding with Climate Control.", 
        image: NEW2 
    }
];

const Home = () => {
    const data = useLoaderData();
    const [petDetails, setPetDetails] = useState([]);

    useEffect(() => {
        setPetDetails(data);
    }, [data]);



    return (
        <div className='my- w-11/12 mx-auto'>

            <section className=" py-16 mb-16"> 
                <div className="container mx-auto px-4">
                    <Swiper
                        modules={[Autoplay, Pagination, Navigation]}
                        spaceBetween={30}
                        slidesPerView={1}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        navigation={true}
                        loop={true}
                        className="h-[500px] rounded-xl shadow-2xl"
                    >
                        {heroSlides.map(slide => (
                            <SwiperSlide key={slide.id}>
                                <div
                                    className="h-full w-full bg-cover bg-center flex items-center justify-start p-10 relative"
                                    style={{ backgroundImage: `url(${slide.image})` }} 
                                >
                                    <div className="absolute inset-0 bg-opacity-30"></div>
                                    <div className="relative text-amber-300 md:text-black max-w-lg p-8 bg-opacity-60 rounded-lg shadow-lg">
                                        <h2 className="text-3xl font-extrabold mb-4 leading-tight">{slide.text}</h2>
                                        <Link to="/services" className="btn bg-[#B87373] hover:bg-[#a36565] text-white border-0 mt-6 text-lg px-8 py-3 rounded-full shadow-lg">
                                            Explore Services
                                        </Link>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>

            <h2 className='text-2xl font-bold my-10 text-center'>Popular Winter Care Services</h2>
            <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {petDetails.map(details => (
                    <PetCard key={details.serviceId} details={details}></PetCard>
                ))}
            </div>

            <section className="bg-fuchsia-100 py-10 my-10">
                <div className="container mx-auto px-4">
                    <h3 className="text-2xl font-bold text-center text-black-800 mb-5">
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


            <section className="mb-5 mx-auto px-20 py-10 bg-gray-200">
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
                    Meet Our Dedicated Experts 👩‍⚕
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    <div className="card bg-base-100 shadow-xl text-center p-8 border-t-8 border-[#B87373] rounded-xl transform hover:-translate-y-2 transition-transform duration-300">
                        <figure className='w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gray-200 shadow-lg'>
                            <img src="https://i.ibb.co.com/FL4HdxnM/dr-1.jpg" alt="Dr. Aliza Khan" className="w-full h-full object-cover" />
                        </figure>
                        <h4 className="text-xl font-bold text-gray-800 mb-2">Dr. Aliza Khan</h4>
                        <p className="text-[#A3C1AD] font-semibold text-lg">Cold Weather Pet Health</p>
                        <p className="text-sm text-gray-500 mt-2">At: <span className='font-medium'>WarmPaws Vet</span></p>
                        <Link to="#" className="btn btn-md bg-[#A3C1AD] hover:bg-[#90a996] text-white border-0 mt-6 text-lg px-6 rounded-full shadow-md">
                            <FaUserMd /> Contact
                        </Link>
                    </div>

                    <div className="card bg-base-100 shadow-xl text-center p-8 border-t-8 border-[#B87373] rounded-xl transform hover:-translate-y-2 transition-transform duration-300">
                        <figure className='w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gray-200 shadow-lg'>
                            <img src="https://i.ibb.co.com/QFvZ0FVM/dr-2.jpg" alt="Dr. Ryan Biswas" className="w-full h-full object-cover" />
                        </figure>
                        <h4 className="text-xl font-bold text-gray-800 mb-2">Dr. Ryan Biswas</h4>
                        <p className="text-[#A3C1AD] font-semibold text-lg">Feline Winter Nutrition</p>
                        <p className="text-sm text-gray-500 mt-2">At: <span className='font-medium'>CozyPets Clinic</span></p>
                        <Link to="#" className="btn btn-md bg-[#A3C1AD] hover:bg-[#90a996] text-white border-0 mt-6 text-lg px-6 rounded-full shadow-md">
                            <FaUserMd /> Contact
                        </Link>
                    </div>

                    <div className="card bg-base-100 shadow-xl text-center p-8 border-t-8 border-[#B87373] rounded-xl transform hover:-translate-y-2 transition-transform duration-300">
                        <figure className='w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gray-200 shadow-lg'>
                            <img src="https://i.ibb.co.com/gLghtw6p/images-1.jpg" alt="Dr. Sophia Ali" className="w-full h-full object-cover" />
                        </figure>
                        <h4 className="text-xl font-bold text-gray-800 mb-2">Dr. Sophia Ali</h4>
                        <p className="text-[#A3C1AD] font-semibold text-lg">Canine Joint Therapy</p>
                        <p className="text-sm text-gray-500 mt-2">At: <span className='font-medium'>Petal Wellness</span></p>
                        <Link to="#" className="btn btn-md bg-[#A3C1AD] hover:bg-[#90a996] text-white border-0 mt-6 text-lg px-6 rounded-full shadow-md">
                            <FaUserMd /> Contact
                        </Link>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Home;
