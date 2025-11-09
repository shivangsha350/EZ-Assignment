import React from "react";
import { Link } from "react-router-dom";

const Branding = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-5 relative text-gray-800">

      {/* 🔙 Back Button */}
      <Link
        to="/"
        className="absolute left-6 top-6 flex items-center gap-2 px-3 py-2 rounded-full hover:bg-orange50 transition"
      >
        <img
          src="/Back btn.png"
          alt="Back"
          className="w-30 h-15"
        />
      </Link>

      {/* 📝 Quote Section */}
      <div className="text-center mb-8">
        <h2 className="text-lg md:text-xl font-serif text-gray-700">
          “A brand is a voice, and a product is a souvenir.” –{" "}
          <span className="font-semibold">Lisa Gansky</span>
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

      {/* 🖼️ Main Content */}
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 mt-8">

        {/* Left Image Card */}
        <div className=" p-3 rounded-md">
          <img
            src="/BrandingCard.png" 
            alt="Branding"
            className="w-72 md:w-80 h-90"
          />
          {/* <p className="text-center mt-3 text-sm font-semibold">Branding</p> */}
        </div>

        {/* Right Text Content */}
        <div className="max-w-md text-left p-4 rounded-lg">
          <p className="mb-2">
            A brand isn’t just what you see – it’s what you remember, what you carry home, and what you trust.
          </p>
          <p className="mb-3">
            We shape brands that people remember, return to, and fall in love with.
          </p>

          <p className="font-semibold mb-2">V creates:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Branding & Communication</li>
            <li>Market Mapping</li>
            <li>Content Management</li>
            <li>Social Media Management</li>
            <li>Rebranding</li>
          </ul>
        </div>
      </div>

      {/* Explore Now Section */}
      <div className="mt-12 flex flex-col items-center gap-2">
        <p className="text-orange-600 font-semibold cursor-pointer hover:underline">
          Explore Now
        </p>
        <img
          src="/Explore Arrow.svg" // 👉 replace with your arrow image
          alt="Arrow"
          className="w-20 h-10 animate-bounce"
        />
      </div>

      {/* Decorative Icons */}
      <img
        src="/Branding Vector1.svg"
        alt="Decorative"
        className="absolute bottom-10 left-10 w-30 h-25 opacity-80"
      />
      <img
        src="/Branding Vector2.svg"
        alt="Decorative"
        className="absolute top-1/3 right-8 w-30 h-30 opacity-80"
      />
      <img
        src="/Branding Vector3.svg"
        alt="Decorative"
        className="absolute bottom-20 right-10 w-20 h-30 opacity-80"
      />
    </section>
  );
};

export default Branding;
