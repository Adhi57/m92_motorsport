const seriesItems = [
    {name: "CRC SPRINT SERIES", href: "#hero"},
    {name: "CROCO ENDURANCE CHAMPIONSHIP", href: "#schedule"},
    {name: "E-RACING GP GE", href: "#drivers"},
    {name: "97th SIM RACING", href: "#series"},
];

export const SeriesSection = () => { 
    return (
        <div className="max-w-7xl mx-auto driver-grid">
                
                <div className="grid grid-cols-2 lg:grid-cols-4 mt-12 gap-6">
                    {seriesItems.map((item, key) => (
                        <a 
                            key={key}
                            href={item.href}
                            className="group block"
                        >
                            <div className="bg-neutral-700 driver-item-box rounded-md overflow-hidden shadow-md transition duration-300 group-hover:shadow-2xl group-hover:scale-[1.01]">
                                <img 
                                    src={`https://placehold.co/${item.imagePlaceholder}`} 
                                    alt={item.name} 
                                    className="w-full h-70 object-cover opacity-80 transition duration-300 group-hover:opacity-100"
                                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/300x400/171717/999?text=No+Image'; }}
                                />
                            </div>

                            <div className="pt-2">
                                <p className="text-sm font-oxanium font-semibold uppercase text-gray-300 group-hover:text-red-500 transition duration-300">
                                    {item.name}
                                </p>
                            </div>
                        </a>
                    ))};
                </div>
        </div>
    );
};