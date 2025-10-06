const aboutImage1 = "/images/m92_mustang_lemans.png";
const aboutImage2 = "/images/m92_onboard_img.jpg";
const mozaicImg1 = "/images/m92_20250808210612_1.jpg";
const mozaicImg2 = "/images/supercars_ford_mustang_phillip_island.jpg";
const mozaicImg3 = "/images/Screenshot_11-06-2025_21-38-37.png";
const mozaicImg4 = "/images/mustang_gt3_sx_lemans.png";

export const AboutSection = () => {
  return (
    <div className="md:mx-18">
      <div className="flex justify-center ">
        <img src={aboutImage1} className="w-120 h-120 object-cover mx-4" />
        <div className="flex flex-col mx-8">
          <p className=" text-xl text-justify font-oxanium text-white w-150">
            M92 Motorsports is a dedicated Sim Racing team committed to constant
            improvement. While we race with humility, we train with relentless
            focus, because passion is our greatest advantage on the digital
            grid.
          </p>

          <button class="self-start mt-5 bg-red-700 hover:bg-red-500 text-white font-semibold py-4 px-6 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition duration-150 ease-in-out">
            Join The Team!
          </button>
        </div>
      </div>
      <div className="flex justify-center mt-20">
        <div className="flex flex-col mx-8">
          <h1 className="font-oxanium text-5xl text-white text-center">WE ARE M92!</h1>
          <p className=" text-xl text-justify font-oxanium text-white w-120">
            Our victories are earned through hard work, not hype. We respect the
            challenge of every race, but our passion ensures we never stop
            chasing that next win.
          </p>
        </div>
        <img src={aboutImage2} className="w-150 h-60 object-cover mx-4" />
      </div>

      <div className="min-h-screen bg-neutral-900 text-white flex flex-col md:flex-row font-inter p-4 md:p-12">
      
      <div className="md:w-3/5 w-full flex items-center justify-center p-4">
        <div className="grid grid-cols-4 gap-4 w-full max-w-4xl">
          
          <div className="col-span-2 h-40 md:h-56 rounded-xl bg-neutral-700 shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-2xl">
            <img src={mozaicImg1} alt="" className="w-full h-full object-cover rounded-xl"/>
          </div>
          <div className="col-span-2 h-40 md:h-56 bg-neutral-700 rounded-xl shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-2xl">
            <img src={mozaicImg2} alt="" className="w-full h-full object-cover rounded-xl"/>
          </div>

          <div className="col-span-1 h-40 md:h-64 bg-neutral-700 rounded-xl shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-2xl">
          <img src={mozaicImg3} alt="" className="w-full h-full object-cover rounded-xl"/>
          </div>
          <div className="col-span-3 h-40 md:h-64 bg-neutral-700 rounded-xl shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-2xl">
          <img src={mozaicImg4} alt="" className="w-full h-full object-cover rounded-xl"/>
          </div>
        </div>
      </div>

      <div className="md:w-2/5 w-full flex items-center justify-start md:justify-end p-8 md:p-4 mt-8 md:mt-0">
        <h1 className=" font-oxanium text-4xl md:text-5xl lg:text-5xl font-bold tracking-tight whitespace-nowrap">
          WE ARE ONE TEAM
        </h1>
      </div>

    </div>


    </div>
  );
};
