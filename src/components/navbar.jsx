import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");
const M92_LOGO = "/images/m92_logo_small_w.png";

const navItems = [
  { name: "Home", href: "/home" },
  { name: "Schedule", href: "/schedule" },
  { name: "Drivers", href: "#drivers" },
  { name: "Series", href: "#series" },
  { name: "Shop", href: "#shop" },
];

export const Navbar = () => {
  const [active, setActive] = useState("Home"); // ✅ define active
  const location = useLocation();

  // ✅ Auto update active link when route changes
  useEffect(() => {
    const current = navItems.find(
      (item) => item.href === location.pathname
    );
    if (current) setActive(current.name);
  }, [location]);

  return (
    <nav
      className={cn(
        "fixed w-full z-40 transition-all duration-300",
        "py-5 bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between mx-auto">
        {/* Logo Section */}
        <a href="#hero">
          <img
            src={M92_LOGO}
            alt="M92 Motorsport Logo"
            className="h-10"
          />
        </a>

        {/* Desktop NAV */}
        <div className="hidden md:flex space-x-8">
          <div className="bg-black/60 backdrop-blur-sm px-4 py-4 rounded-md">
            {navItems.map((item, key) => (
              <Link
                key={key}
                to={item.href}
                onClick={() => setActive(item.name)} // ✅ click changes active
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
        </div>
      </div>
    </nav>
  );
};
