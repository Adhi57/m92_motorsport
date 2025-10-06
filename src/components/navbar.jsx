import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");
const M92_LOGO = "/images/m92_logo_small_w.png";

const navItems = [
  { name: "Home", href: "/home" },
  { name: "Schedule", href: "/schedule" },
  { name: "Drivers", href: "/drivers" },
  { name: "Series", href: "#series" },
  { name: "Shop", href: "/shop" },
];

export const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [isOpen, setIsOpen] = useState(false); // ✅ state for mobile menu
  const location = useLocation();

  useEffect(() => {
    const current = navItems.find(
      (item) => item.href === location.pathname
    );
    if (current) setActive(current.name);
  }, [location]);

  return (
    <nav className={cn("fixed w-full z-40 transition-all duration-300 xs:bg-black/60 backdrop-blur-sm", "py-5")}>
      <div className="container flex items-center justify-between mx-auto px-4 md:px-0 ">
        {/* Logo */}
        <Link to="/home">
          <img src={M92_LOGO} alt="M92 Motorsport Logo" className="h-10" />
        </Link>

        {/* Desktop NAV */}
        <div className="hidden md:flex space-x-8 bg-black/60 backdrop-blur-sm p-5 rounded-md">
          {navItems.map((item, key) => (
            <Link
              key={key}
              to={item.href}
              onClick={() => setActive(item.name)}
              className={`font-oxanium mx-4 text-md transition duration-300 ${
                active === item.name
                  ? "text-red-600 font-semibold underline underline-offset-4"
                  : "text-white hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                // X icon
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                // Hamburger icon
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur-sm w-full absolute top-full left-0 z-30">
          <div className="flex flex-col py-4">
            {navItems.map((item, key) => (
              <Link
                key={key}
                to={item.href}
                onClick={() => {
                  setActive(item.name);
                  setIsOpen(false); // close menu on click
                }}
                className={`font-oxanium text-white px-6 py-3 transition duration-300 ${
                  active === item.name ? "text-red-600 font-semibold" : "hover:text-red-500"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
