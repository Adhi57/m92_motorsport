import React, { useEffect, useState } from 'react';

import { Navbar } from "../components/navbar";

const ScheduleCard = ({ schedule, isFinished = false }) => {
    const statusColor = isFinished 
        ? "bg-gray-600 text-gray-200" 
        : "bg-green-700 text-white";
    
    const buttonText = isFinished ? "hidden" : "VIEW RACE";
    const buttonColor = isFinished 
        ? "bg-gray-700 hover:bg-gray-500" 
        : "bg-red-700 hover:bg-red-500";
    const buttonHref = isFinished ?  "" : schedule.streaming_link;

    return (
        <div key={schedule.id} className="border-2 border-neutral-700 rounded-lg overflow-hidden shadow-md transition duration-300 transform hover:scale-[1.01] hover:shadow-2xl bg-neutral-800">
            <p className="p-3 text-md font-oxanium font-bold uppercase text-white transition duration-300 truncate">
                {schedule.nama_event}
            </p>
            <div className="h-48">
                <img 
                    src={`images/${schedule.series_logo}`}
                    alt={schedule.nama_event} 
                    className="w-full h-full object-contain opacity-80 transition duration-300 hover:opacity-100"
                    
                    onError={(e) => { 
                        e.target.onerror = null; 
                        e.target.src = 'https://placehold.co/400x192/262626/ddd?text=No+Image'; 
                    }}
                />
            </div>
            
            <div className="p-3">
                <div className='flex justify-between items-start mb-2'>
                    <p className="text-xs font-oxanium font-semibold uppercase text-gray-300">
                        {schedule.game}
                    </p>
                    <p className={`text-xs font-oxanium font-bold px-2 py-0.5 rounded-full ${statusColor}`}>
                        {schedule.status}
                    </p>
                </div>

                <p className="text-xl font-oxanium font-bold uppercase text-red-500 mb-2">
                    {schedule.track}
                </p>

                <div className='flex gap-4 mb-4 text-sm font-oxanium text-gray-400'>
                    <p>
                        {new Date(schedule.tanggal).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </p>
                    <p>
                        {schedule.jam ? schedule.jam.toString().slice(0, 5) : 'N/A'} WIB
                    </p>
                </div>

                <div className="flex justify-end">
                    <a href={buttonHref} className={`${buttonColor} ${buttonText} text-white text-xs font-medium py-2 px-6 rounded-md shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-75 transition duration-150 ease-in-out`}>{buttonText}</a>
                </div>
            </div>
        </div>
    );
}

export const Schedule = () => {
    // Sample data to run the component if API is unreachable
    const [schedules, setSchedules] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect (()=> {
        const fetchData = async () => {
            try {
                const res = await fetch("http://localhost:8081/schedules");
                const data = await res.json();
                data.sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
                setSchedules(data);
            } catch (err) {
                console.error("Failed to fetch schedules from API, using mock data:", err);
                } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    // FIX: Removed incorrect function declarations and used the correct filter syntax
    const upcomingSchedules = schedules.filter(schedule => 
        schedule.status === 'Upcoming'
    ); 

    const finishedSchedules = schedules.filter(schedule => 
        schedule.status === 'Finished'
    ); 

    if (isLoading) {
        return (
            <div className="min-h-screen bg-neutral-900 flex justify-center items-center">
                <div className="text-red-600 font-oxanium text-2xl animate-pulse">Loading Schedules...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-900 overflow-hidden">
            <Navbar/>
            <main className="max-w-7xl mx-auto px-4 py-8">
                
                {/* Header */}
                <h1 className="font-oxanium text-white text-5xl text-center underline underline-offset-4 decoration-4 decoration-red-700 mt-20 mb-16">
                    2025 M92 MOTORSPORT SCHEDULE
                </h1>

                {/* --- Upcoming Schedules --- */}
                <section id="upcoming" className="mb-16">
                    <h3 className="font-oxanium mb-8 text-3xl text-red-500 font-bold border-b border-neutral-700 pb-2">
                        UPCOMING RACES
                    </h3>

                    {upcomingSchedules.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {upcomingSchedules.map((schedule) => (
                                <ScheduleCard key={schedule.id} schedule={schedule} isFinished={false} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-400 font-oxanium text-lg text-center p-10 bg-neutral-800 rounded-lg">
                            There is no schedule right now!
                        </p>
                    )}
                </section>

                {/* --- Finished Schedules --- */}
                <section id="finished">
                    <h3 className="font-oxanium mb-8 text-3xl text-gray-400 font-bold border-b border-neutral-700 pb-2">
                        FINISHED RACES
                    </h3>

                    {finishedSchedules.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {finishedSchedules.map((schedule) => (
                                <ScheduleCard key={schedule.id} schedule={schedule} isFinished={true} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-400 font-oxanium text-lg text-center p-10 bg-neutral-800 rounded-lg">
                            No Races this season.
                        </p>
                    )}
                </section>
            </main>
        </div>
    );
};

export default Schedule;
