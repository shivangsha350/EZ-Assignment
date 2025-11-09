import React from "react";

export default function HeroSection() {
  return (
    <section className="min-h-screen  flex flex-col md:flex-row items-center justify-center px-6 md:px-10 py-10 p-0 m-0">

      {/* LEFT SIDE */}
      <div className="relative w-full md:w-1/2 flex items-center justify-center mb-10 md:mb-0">

        {/* Flower */}
        <img
          src="/Hero Mandala.png"
          alt="Flower"
          className="absolute w-[300px] sm:w-[380px] md:w-[500px] opacity-70"
        />

        {/* V Films */}
        <img
          src="/VFilms Logo.png"
          alt="V Films Logo"
          className="relative w-[160px] sm:w-[200px] md:w-[260px] z-10 mt-4"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 md:pl-10 text-center md:text-left">

        {/* Tagline */}
        {/* Tagline */}
        <h2
          className="font-[Playfair Display] italic font-light text-[#26466e]
  text-[24px] sm:text-[30px] md:text-[48px]
  leading-[1.45] tracking-[0.5px] mb-5"
        >
          Yarnan is where stories find <br />
          their voice and form.
        </h2>

        {/* Links */}
        <p
          className="text-[#b84e36] font-semibold
  text-[26px] sm:text-[34px] md:text-[38px]
  tracking-[1px] mb-7"
        >
          Films<span className="text-gray-500"> . </span>
          Brands<span className="text-gray-500"> . </span>
          Art
        </p>

        {/* Paragraph */}
        <p
          className="text-[#3b3b3b] text-[15px]
  leading-[1.85] tracking-[0.2px]
  max-w-[450px] opacity-90"
        >
          Since 2004, VY’s been telling stories — stories of people, their
          journeys, and the places that shape them. Some begin in polished
          boardrooms, others in humble living spaces. But every story starts
          the same way: by listening within. VY believes that trust, patience,
          and an eye for the unseen to capture what truly matters. V doesn’t
          just tell stories — V honors them.
        </p>
      </div>
    </section>
  );
}
