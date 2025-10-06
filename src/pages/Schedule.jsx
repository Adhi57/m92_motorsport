import React, { useEffect, useState } from 'react';

import { Navbar } from "../components/navbar";

export const Schedule = () => {
    const [schedules, setSchedules] = useState([])
    useEffect (()=> {
        fetch("http://localhost:8081/schedules")
        .then(res => res.json())
        .then(data => setSchedules(data))
        .catch(err => console.log(err));
    }, [])

const upcomingSchedules = schedules.filter(schedule => 
    schedule.status === 'Mendatang'
);

  return (
    <div className="min-h-screen bg-neutral-900 lg:max-w-screen overflow-hidden">
      <Navbar/>
      <h1 className="font-oxanium text-white text-5xl text-center underline underline-offset-4 decoration-4 decoration-red-700 mt-42">
        M92 MOTORSPORT SCHEDULE
      </h1>

      <div className="max-w-7xl mx-auto driver-grid mt-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingSchedules.map((schedule) => (
            <div key={schedule.id} className=" border-2 border-neutral-700 driver-item-box rounded-md overflow-hidden shadow-md transition duration-300 group-hover:shadow-2xl group-hover:scale-[1.01]">
              <p className=" p-2 text-sm font-oxanium font-semibold uppercase text-white group-hover:text-red-500 transition duration-300">{schedule.series}</p>
              <img 
                src={schedule.track} 
                alt={schedule.nama_event} 
                className="w-full h-70 object-cover opacity-80 transition duration-300 group-hover:opacity-100"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/300x400/171717/999?text=No+Image'; }}
              />
              <div className="pt-2 px-2">
                <div className='flex justify-between items-center'>
                <p className="text-sm font-oxanium font-semibold uppercase text-white group-hover:text-red-500 transition duration-300">
                  {schedule.nama_event}
                </p>
                <p className="text-sm font-oxanium font-semibold uppercase text-gray-300 group-hover:text-red-500 transition duration-300">
                  {schedule.status}
                </p>
                </div>


                <div className='flex gap-4'>
                <p className="text-sm font-oxanium font-semibold uppercase text-gray-300 group-hover:text-red-500 transition duration-300">
                {new Date(schedule.tanggal).toISOString().slice(0, 10)}
                </p>
                <p className="text-sm font-oxanium font-semibold uppercase text-gray-300 group-hover:text-red-500 transition duration-300">
                 {(schedule.jam).toString().slice(0, 5)} WIB
                </p>
                </div>
                <div className="flex justify-end max-w-7xl mt-2 mb-4">
                  <button className="bg-red-700 hover:bg-red-500 text-white text-xs font-medium py-1 px-5 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition duration-150 ease-in-out">
                    VIEW RACE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
