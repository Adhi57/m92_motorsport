import React, { useEffect, useState } from 'react';
import { Navbar } from "../components/navbar";


const DriverCard = ({ driver }) => {

    const ratingColors = {
        platinum: "bg-gray-400 text-black",
        gold: "bg-yellow-500 text-black",
        silver: "bg-gray-300 text-black",
        bronze: "bg-orange-700 text-white",
        copper: "bg-red-600 text-white",
        iron: "bg-gray-800 text-white"
    };

    const badgeColor = ratingColors[driver.driver_rating] || "bg-gray-700 text-white";

    return (
        <div key={driver.id} className="border-2 border-neutral-700 rounded-lg overflow-hidden shadow-md transition duration-300 transform hover:scale-[1.01] hover:shadow-2xl bg-neutral-800">
            <p className="p-3 text-md font-oxanium font-bold uppercase text-white transition duration-300 truncate">
               DRIVER RANK : {driver.driver_rank}
            </p>
            <div className="h-48">
                <img 
                    src={driver.driver_img ? `images/${driver.driver_img}` : '/images/the_stig.png'}
                    alt={driver.name} 
                    className="w-full h-full object-contain opacity-80 transition duration-300 hover:opacity-100"
                />
            </div>
            
            <div className="p-3">
                <div className='flex justify-between items-start mb-2'>
                    <p className="text-xs font-oxanium font-semibold uppercase text-gray-300">
                        {driver.nationality}
                    </p>
                    <p className={`text-xs font-oxanium font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>
                        {driver.driver_rating}
                    </p>
                </div>

                <p className="text-xl font-oxanium font-bold uppercase text-red-500 mb-2">
                    {driver.name}
                </p>

                <div className='flex gap-4 mb-4 text-sm font-oxanium text-gray-400'>
                    <p>SR: {driver.safety_rating}</p>
                    <p>SP: {driver.safety_points}</p>
                    <p>ELO: {driver.total_elo}</p>
                </div>
                <div className='flex gap-4 mb-4 text-sm font-oxanium text-gray-400'>
                    <p>{driver.notes}</p>
                </div>
            </div>
        </div>
    );
}

export const Drivers = () => {
    const [drivers, setDrivers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch("http://localhost:8081/drivers");
                const data = await res.json();
                // Sort by driver_rank ascending
                data.sort((a, b) => a.driver_rank - b.driver_rank);
                setDrivers(data);
            } catch (err) {
                console.error("Failed to fetch drivers from API:", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-neutral-900 flex justify-center items-center">
                <div className="text-red-600 font-oxanium text-2xl animate-pulse">Loading Drivers...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-900 overflow-hidden">
            <Navbar/>
            <main className="max-w-7xl mx-auto px-4 py-8">
                <h1 className="font-oxanium text-white text-5xl text-center underline underline-offset-4 decoration-4 decoration-red-700 mt-20 mb-16">
                    2025 M92 MOTORSPORT DRIVERS
                </h1>

                <section id="drivers" className="mb-16">
                    {drivers.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {drivers.map((driver) => (
                                <DriverCard key={driver.id} driver={driver}/>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-400 font-oxanium text-lg text-center p-10 bg-neutral-800 rounded-lg">
                            There are no drivers right now!
                        </p>
                    )}
                </section>
            </main>
        </div>
    );
};

export default Drivers;
