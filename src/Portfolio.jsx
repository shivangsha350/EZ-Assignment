import React from "react";

const Portfolio = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-12 py-16 overflow-hidden">

      {/* 🎥 Left Decorative Camera */}
      <img
        src="/Camerabig.svg" // 👉 replace with your camera illustration
        alt="Decorative Camera"
        className="absolute left-6 top-1/6 w-20 md:w-56 opacity-90"
      />

      {/* 🌸 Bottom Right Mandala Decoration */}
      <img
        src="/Mandala.png" // 👉 replace with your mandala image
        alt="Mandala"
        className="absolute bottom-0 right-0 w-48 md:w-72 opacity-80"
      />

      {/* ✨ Section Title */}
      <div className="text-center mb-10 z-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
          The Highlight Reel
        </h2>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Watch the magic we’ve captured.
        </p>
      </div>

      {/* 🎞️ Film Frame & Video Section */}
      <div className="relative flex items-center justify-center rounded-lg overflow-hidden shadow-md">
        
        {/* Left Arrow */}
        <div className="absolute left-2 md:left-4 z-20 cursor-pointer hover:scale-110 transition">
          <img
            src="/LeftArrow.png" // 👉 replace with your arrow image
            alt="Previous"
            className="w-8 md:w-10"
          />
        </div>

        {/* Film Frame Background */}
        <img
          src="/PortfolioCard.png" // 👉 replace with your film strip frame
          alt="Film Frame"
          className="w-[90vw] md:w-[700px] lg:w-[850px] h-auto"
        />

        {/* Embedded Video */}
        {/* <div className="absolute w-[70%] md:w-[520px] lg:w-[600px] h-[200px] md:h-[300px] flex items-center justify-center">
          <iframe
            className="w-full h-full rounded-md shadow-lg"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ" // 👉 replace with your actual video link
            title="Highlight Reel"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div> */}

        {/* Right Arrow */}
        <div className="absolute right-2 md:right-4 z-20 cursor-pointer hover:scale-110 transition">
          <img
            src="/RightArrow.png" // 👉 replace with your arrow image
            alt="Next"
            className="w-8 md:w-10"
          />
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
