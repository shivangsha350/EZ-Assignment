import React from "react";
import { Link } from "react-router-dom";

const FilmProduction = () => {
  return (
    <section className="min-h-screen  flex flex-col items-center justify-center px-6 py-10 relative text-gray-800">
{/* 🔙 Back Button */}
<Link
  to="/"
  className="absolute left-6 top-6 flex items-center gap-2 px-3 py-2 rounded-full hover:bg-orange-50 transition"
>
  <img
    src="/Back btn.png"   
    alt="Back"
    className="w-10 h-15 md:w-30 md:h-15"
  />
</Link>


{/* 📝 Quote with underline image */}
<div className="text-center mb-8">
  <h2 className="text-lg md:text-xl font-serif text-gray-700">
    “Filmmaking is a chance to live many lifetimes.” –{" "}
    <span className="font-semibold">Robert Altman</span>
  </h2>

  {/* Decorative underline image */}
  <div className="flex justify-center mt-3">
    <img
      src="/Brush.svg"  
      alt="underline"
      className="w-[500px] md:w-[600px]"
    />
  </div>
</div>


      {/* 🖼️ Main Section */}
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 mt-8">
        {/* Left Image Box */}
        <div className=" p-3 rounded-md">
          <img
            src="/FilmProductionCard.png"
            alt="Film Production"
            className="w-72 md:w-80 h-90"
          />
          {/* <p className="text-center mt-3 text-sm font-semibold">
            Film Production
          </p> */}
        </div>

        {/* Right Text Box */}
        <div className="max-w-md text-left">
          <p className="mb-2">Who says films are just an escape?</p>
          <p className="mb-2">
            We see them as a way to live many lives – to feel, to explore, and
            to tell stories that stay.
          </p>
          <p className="mb-3">
            And with each film, we carry new memories and new reasons to keep
            creating.
          </p>

          <p className="font-semibold mb-2">V crafts:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Documentaries</li>
            <li>Corporate Videos</li>
            <li>2D Animation Videos</li>
            <li>3D Animation Videos</li>
          </ul>
        </div>
      </div>

      {/* Explore Now */}
      <div className="mt-12 flex flex-col items-center gap-2">
        <p className="text-orange-600 font-semibold cursor-pointer hover:underline">
          Explore Now
        </p>
        <img
          src="/Explore Arrow.svg"
          alt="Arrow"
          className="w-20 h-10 animate-bounce"
        />
      </div>

      {/* Decorative Icons */}
<img
  src="/Tripod.svg"
  alt="Camera"
  className="absolute bottom-20 right-50 w-28 h-28 opacity-80"
/>

<img
  src="/Camera 01.svg"
  alt="Film Reel Icon"
  className="absolute top-1/8 right-10 w-32 h-32 opacity-80"
/>

<img
  src="/Camera 03.svg"
  alt="Tripod Icon"
  className="absolute bottom-80 right-20 w-24 h-24 opacity-80"
/>

    </section>
  );
};

export default FilmProduction;
