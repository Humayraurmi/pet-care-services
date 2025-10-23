import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/footer';
import PetDetailsCard from '../components/PetDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const ServiceDetails = () => {
    const data = useLoaderData();
    const {serviceId} = useParams();
    const [services, setServices] = useState({});
    // console.log(data, serviceId, services)

    useEffect(()=>{
        const servicesData = data.find((singleServices) => singleServices.serviceId == serviceId);
        setServices(servicesData);
    }, [data, serviceId]);
    return (
        <div>
            <header>
                <Navbar></Navbar>
            </header>
            <main className='w-11/12 mx-auto'>
                <PetDetailsCard services={services}></PetDetailsCard>
            </main>
            <footer className='pt-5'>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default ServiceDetails;