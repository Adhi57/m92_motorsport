const sponsorItems = [
    {src:"/images/logo_gpart.png", alt: "GP ART ID", href: "#hero"},
    {src:"/images/m92_design_logo.png", alt: "M92 Design", href: "#hero"},
    {src:"/images/logo_arm.png", alt: "Autorandomagz.id", href: "#schedule"},
    {src:"/images/logo_aeth.png", alt: "Aetheris.co", href: "#drivers"},
    {src:"/images/logo_gscex.png", alt: "GSCEx Racing Academy", href: "#series"},
];

export const Sponsors = () => { 
    return (
        <div className="max-w-7xl mx-auto driver-grid">
                
                <div className="grid grid-cols-2 lg:grid-cols-5 mt-12 gap-3">
                    {sponsorItems.map((item, key) => (
                        <div key={key} className="h-32 w-32 mx-auto">
                            <a href={item.href} target="_blank" rel="noopener noreferrer"> 
                                <img
                                    className="h-full w-full object-contain"
                                    src={item.src}
                                    alt={item.alt}
                                />
                            </a>
                        </div>
                    ))}
                </div>
        </div>
    );
};