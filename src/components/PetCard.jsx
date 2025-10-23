import React from 'react';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const PetCard = ({ details }) => {
    const {serviceId} = details; 
    return (
        <div key={details.serviceId} className="card bg-base-100 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <figure className='h-52 overflow-hidden rounded-t-lg'>
                <img
                    src={details.image}
                    alt={details.serviceName}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
            </figure>
            <div className="card-body p-6">

                <h4 className="card-title text-2xl text-gray-800 h-16 leading-tight">
                    {details.serviceName}
                </h4>

                <div className="flex justify-between items-center text-gray-600 mb-3 border-t pt-3 border-gray-100">
                    <p className="flex items-center gap-1 font-semibold text-lg">
                        <FaStar className="text-yellow-500" /> {details.rating}
                        <span className="text-sm text-gray-500 ml-1">({details.slotsAvailable} slots)</span>
                    </p>
                    <p className="text-3xl font-extrabold text-[#B87373]">${details.price}</p>
                </div>

                <div className="card-actions justify-end">
                    <Link
                        to={`/service/${serviceId}`}
                        className="btn bg-[#A3C1AD] hover:bg-[#90a996] text-white border-0 w-full text-lg"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PetCard;