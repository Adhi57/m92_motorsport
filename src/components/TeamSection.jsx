import React, { useEffect, useState } from "react";

export const TeamSection = () => { 
    const [driver, setDrivers] = useState([])
    useEffect (()=> {
        fetch("http://localhost:8081/drivers")
        .then(res => res.json())
        .then(data => setDrivers(data))
        .catch(err => console.log(err));
    }, [])

    return (
        <div className="max-w-7xl mx-auto driver-grid">
                
                <div className="grid grid-cols-2 lg:grid-cols-4 mt-12 gap-6">
                    {driver.map((drivers) => (
                        <a 
                            key={drivers.id}
                            className="flex flex-col"
                        >
                            <div className="bg-neutral-700 driver-item-box rounded-md overflow-hidden shadow-md transition duration-300 group-hover:shadow-2xl hover:scale-[1.01]">
                                <img 
                                    src={`/uploads/${drivers.img}`}
                                    alt={drivers.driver_name} 
                                    className="w-full h-90 object-cover aspect-auto opacity-80 transition duration-300 group-hover:opacity-100"
                                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/300x400/171717/999?text=No+Image'; }}
                                />
                            </div>

                            <div className="pt-2">
                                <p className="text-sm font-oxanium font-semibold uppercase text-gray-300 group-hover:text-red-500 transition duration-300">
                                    {drivers.driver_name}
                                </p>
                            </div>
                        </a>
                    ))};
                </div>

                <div className="flex justify-center max-w-7xl">
                    <button class=" bg-red-700 hover:bg-red-500 text-white font-semibold py-4 px-6 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition duration-150 ease-in-out">
                    FULL DRIVER ROSTER
                    </button>
                </div>
        </div>
    );
};