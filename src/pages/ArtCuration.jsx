import React from "react";
import { Link } from "react-router-dom";

const ArtCuration = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-10 relative text-gray-800">

      {/* 🔙 Back Button */}
      <Link
        to="/"
        className="absolute left-6 top-6 flex items-center gap-2 px-3 py-2 rounded-full hover:bg-orange-50 transition"
      >
        <img
          src="/Back btn.png" 
          alt="Back"
          className="w-30 h-15"
        />
      </Link>

      {/* 📝 Quote Section */}
      <div className="text-center mb-8">
        <h2 className="text-lg md:text-2xl font-serif text-gray-700">
          “V take art where it belongs, to the people.” –{" "}
          <span className="font-semibold">Vernita Verma</span>
        </h2>
        {/* Decorative underline image */}
        <div className="flex justify-center mt-3">
          <img
            src="/Brush.svg" 
            alt="underline"
            className="w-[200px] md:w-[600px]"
          />
        </div>
      </div>

      {/* 🖼️ Main Content */}
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 mt-8">

        {/* Left Image Card */}
        <div className=" p-3 rounded-md">
          <img
            src="/ArtCurationCard.png" 
            alt="Art Curation"
            className="w-72 md:w-80 h-90"
          />
        </div>

        {/* Right Text Content */}
        <div className="max-w-md text-left p-4 rounded-lg text-xl">
          <p className="mb-2">
            Art isn’t meant to sit on distant walls – it’s meant to breathe, to travel, to belong.
          </p>
          <p className="mb-3">
            Through every festival, every performance, and every gathering, we help stories find their stage and their people.
          </p> <br />

          <p className="font-semibold mb-2">V curates:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Art Festivals</li>
            <li>Live Performances</li>
            <li>Community Events</li>
            <li>Cultural Storytelling</li>
          </ul>
        </div>
      </div>

      {/* Explore Now Section */}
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
        src="/Art Curation Icons1.svg"
        alt="Decorative"
        className="absolute bottom-10 left-10 w-16 h-30 opacity-80"
      />
      <img
        src="/Art Curation icons2.svg"
        alt="Decorative"
        className="absolute top-1/3 right-8 w-30 h-20 opacity-80"
      />
      <img
        src="/public/Art Curation icons3.svg"
        alt="Decorative"
        className="absolute bottom-20 right-10 w-20 h-20 opacity-80"
      />
    </section>
  );
};

export default ArtCuration;
