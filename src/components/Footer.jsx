const m92LogoBLack = "images/m92_logo_sm_black.png"

export const Footer = () => {
    return (
        <footer className="bg-gray-200 py-12 font-oxanium mt-12">
            <div className="max-w-screen mx-auto px-13 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Logo Section */}
                <div className="flex items-center justify-between md:justify-start">
                    <img src={m92LogoBLack} alt="M92 Motorsport Logo" className="h-24 w-auto object-contain" />
                </div>

                {/* Contacts Section */}
                <div>
                    <h3 className="text-lg font-semibold border-b-2 border-gray-400 pb-2 mb-4 text-gray-800">Contacts</h3>
                    <p className="text-gray-700 mb-1">M92 Motorsport</p>
                    <p className="text-gray-700">m92motorsport@gmail.com</p>
                </div>

                {/* Quick Links Section */}
                <div>
                    <h3 className="text-lg font-semibold border-b-2 border-gray-400 pb-2 mb-4 text-gray-800">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><a href="#home" className="text-gray-700 hover:text-gray-900">Home</a></li>
                        <li><a href="#schedule" className="text-gray-700 hover:text-gray-900">Schedule</a></li>
                        <li><a href="#cars-drivers" className="text-gray-700 hover:text-gray-900">Cars and Drivers</a></li>
                        <li><a href="#series" className="text-gray-700 hover:text-gray-900">Series</a></li>
                        <li><a href="#shop" className="text-gray-700 hover:text-gray-900">Shop</a></li>
                    </ul>
                </div>

                {/* Socials Section */}
                <div>
                    <h3 className="text-lg font-semibold border-b-2 border-gray-400 pb-2 mb-4 text-gray-800">Socials</h3>
                    <p className="text-gray-700">Follow us on the socials, stay in touch and become part of M92 Motorsport.</p>
                </div>

            </div>
        </footer>
    );
}