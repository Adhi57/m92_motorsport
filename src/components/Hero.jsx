const M92_hero_img = "/images/m92_hero_image.png";

export const Hero = () => {
    return (
        <div 
            className="
                h-screen w-full 
                bg-cover bg-no-repeat 
                flex items-start justify-start p-8 
                border-b-4 border-red-600 
                id='hero'

                bg-[linear-gradient(to_bottom,rgba(0,0,0,0.7),rgba(0,0,0,0.2)_50%,transparent),url('/images/m92_hero_image.png')] 
                
                md:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.6),rgba(0,0,0,0.1)_50%,transparent),url('/images/m92_hero_image.png')]
                
                /* 3. Image Positioning */
                bg-center sm:bg-center 
            " 
            id="hero"
        >
            <div className="text-left text-white max-w-lg mt-20 mx-0 md:mx-19 md:my-35 p-4 sm:p-0">
                <h1 className="text-3xl md:text-5xl font-oxanium font-semibold tracking-tight drop-shadow-lg">#Driven by Passion</h1>
                <p className="mt-2 text-base md:text-xl font-oxanium font-light">Beyond the Screen, We're Driven by Passion.</p>
            </div>
        </div>
    );
}