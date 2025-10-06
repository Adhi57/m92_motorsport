import { Navbar } from "../components/navbar";
import { Hero } from "../components/Hero";
import { AboutSection } from "../components/aboutSection";
import { TeamSection } from "../components/TeamSection";
import { SeriesSection } from "../components/SeriesSection";
import { SocialSection } from "../components/SocialSection";
import { ScheduleSection } from "../components/ScheduleSection";
import { Sponsors } from "../components/Sponsors";
import { Footer } from "../components/Footer";

const discordLogo = "/images/discord_logo.png";
const m92LogoLong = "/images/m92_logo_long_w.png";
const spontanLogo = "/images/spontan_logo.png";
const pronexLogo = "/images/pronex_logo.png";

export const Home = () => {
  return (
    <div className="min-h-screen bg-neutral-900 lg:max-w-screen overflow-hidden">
      {/* Navbar */}
      <Navbar />
      {/* Hero Section */}

      <Hero />

      {/* Main Content */}

    {/* WELCOME SECTION */}
    <div 
            className="
                flex flex-col md:flex-row 
                items-center justify-between 
                p-6 sm:p-8 
                md:my-8 md:mx-18 md:py-15 
                border-red-600 border-b-4
            "
        >
            {/* Left Content Column (Text) */}
            <div className="text-center md:text-left text-white mb-6 md:mb-0">
                <h1 className="text-xl sm:text-3xl font-oxanium font-semibold tracking-tight drop-shadow-lg">
                    WELCOME TO
                </h1>
                {/* Text size is larger on all screens for emphasis */}
                <p className="mt-1 text-4xl sm:text-5xl font-oxanium font-light">
                    M92 MOTORSPORT
                </p>
                <p className="mt-2 text-sm sm:text-base font-oxanium font-light">
                    Join the team that is Built for the Win, Driven by Passion.
                </p>
            </div>

            {/* Right Content Column (Join/Discord) */}
            <div className="flex flex-col items-start xs:items-end">
                <h1 className="text-xl sm:text-3xl font-oxanium font-medium text-white mb-3">
                    Join Us On
                </h1>
                
                <img 
                    src={discordLogo} 
                    alt="Discord Logo" 
                    className="w-100 h-40 object-contain xs:w-20 xs:h-20 my-3" 
                />
                
                <div className="mt-3 self-end">
                    {/* 2. Changed 'class' to 'className' */}
                    <button className=" bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition duration-150 ease-in-out">
                        Join Now
                    </button>
                </div>
            </div>
        </div>
    {/* ABOUT SECTION */}
            <img src={m92LogoLong} alt="M92 Motorsport" className="mx-auto my-18" />
    
      <AboutSection />


    {/* Meet the Team */}
    <h1 className="font-oxanium text-white text-5xl text-center underline underline-offset-4 decoration-4 decoration-red-700 mt-12">MEET THE TEAM</h1>
    <TeamSection/>

                <div className="flex lg:mx-30 lg:justify-between 2xl:mx-80 items-center mt-30">
                    <h1 className="font-oxanium text-white text-5xl text-left underline underline-offset-4 decoration-4 decoration-red-700">SERIES</h1>
                    <div>
                        <button class=" bg-red-700 hover:bg-red-500 text-white font-semibold py-2 px-6 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition duration-150 ease-in-out">
                            VIEW ALL SERIES
                        </button>
                    </div>

                </div> 
    <SeriesSection />

    {/* NEXT ON THE GRID */}

                <div className="flex lg:mx-30 lg:justify-between 2xl:mx-80 items-center mt-30">
                    <h1 className="font-oxanium text-white text-5xl text-left underline underline-offset-4 decoration-4 decoration-red-700">NEXT ON THE GRID</h1>
                    <div>
                        <button class=" bg-red-700 hover:bg-red-500 text-white font-semibold py-2 px-6 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition duration-150 ease-in-out">
                            VIEW ALL SCHEDULE
                        </button>
                    </div>

                </div>
    <ScheduleSection/>

    {/* Social Section */}
    <h1 className="font-oxanium text-white text-5xl text-center underline underline-offset-4 decoration-4 decoration-red-700 mt-12">FOLLOW OUR SOCIALS</h1>

    {/* SPONSORS SECTION */}
    <h1 className="font-oxanium text-white text-5xl text-center underline underline-offset-4 decoration-4 decoration-red-700 mt-12">PARTNERS & SPONSORS</h1>
    <div className="flex justify-center">
        <div>
            <h3 className="font-oxanium mt-17 mb-7 text-2xl text-white">RACING WITH :</h3>
            <img src={spontanLogo} alt="Spontan Balap" className="w-220 h-50 object-contain" />
        </div>
    </div>

    <div className="flex justify-center">
        <div>
            <h3 className="font-oxanium mt-17 mb-7 text-2xl text-white">SUPORTED BY :</h3>
            <img src={pronexLogo} alt="Project Nexus" className="w-220 h-50 object-contain" />
        </div>
    </div>
    <h1 className="font-oxanium text-center text-white text-2xl mx-30 mt-25">ALSO SUPPORTED BY :</h1>
    <Sponsors/>

      {/* Footer */}

      <Footer />

    </div>
  );
};
