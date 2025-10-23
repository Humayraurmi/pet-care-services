import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import PetCard from '../components/petcard';
import { FaLightbulb, FaUserMd } from 'react-icons/fa';

const Home = () => {
  const data = useLoaderData();
  const [petDetails, setPetDetails] = useState([]);

  useEffect(() => {
    setPetDetails(data);
  }, [data]);

  // Static/Fake Data
  const winterTips = [
    "Check paw pads",
    "Hydrate",
    "Warm beds"
  ];

  const expertVets = [
    { id: 1, name: "Dr. Alex Bentley", title: "Senior Veterinarian", img: "https://i.ibb.co.com/QFvZ0FVM/dr-2.jpg" },
    { id: 2, name: "Dr. Anya Stone", title: "Pet Nutrition Expert", img: "https://i.ibb.co.com/FL4HdxnM/dr-1.jpg" },
    { id: 3, name: "Dr. Ron Carter", title: "Animal Behaviorist", img: "https://i.ibb.co.com/gLghtw6p/images-1.jpg" }
  ];

  return (
    <div className='my-10'>
      {/* Pet Service Cards */}
      <h2 className='text-2xl font-bold mb-5'>Popular Winter Care Services</h2>
      <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
        {petDetails.map(details => (
          <PetCard key={details.serviceId} details={details}></PetCard>
        ))}
      </div>

      {/* Combined Section Card (Side by side layout) */}
      <div className='bg-slate-500 text-white mt-12 rounded-2xl shadow-md p-8 flex flex-col md:flex-row justify-between items-start gap-8'>
        
        {/* Left: Winter Care Tips */}
        <div className='md:w-1/2'>
          <h2 className='text-xl font-semibold flex items-center gap-2 mb-4'>
            <FaLightbulb className='text-yellow-300' /> Winter Care Tips for Pets
          </h2>

          {/* Vertical UL items */}
          <ul className='space-y-2 text-base'>
            {winterTips.map((tip, index) => (
              <li key={index} className='flex items-center gap-2'>
                ❄️ {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Expert Vets */}
        <div className='md:w-1/2'>
          <h2 className='text-xl font-semibold flex items-center gap-2 mb-6'>
            <FaUserMd className='text-white' /> Meet Our Expert Vets
          </h2>
          <div className='flex flex-wrap justify-center md:justify-start gap-6'>
            {expertVets.map(vet => (
              <div key={vet.id} className='text-center'>
                <img
                  src={vet.img}
                  alt={vet.name}
                  className='w-20 h-20 rounded-full mx-auto mb-2 object-cover border-2 border-white'
                />
                <h3 className='font-semibold text-sm'>{vet.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
