import React from "react";
import { Link } from "react-router-dom";

export default function ServicesSection() {
  return (
    <section className="w-screen overflow-hidden py-16 text-center">
      {/* Heading */}
      <h2 className="text-[#1b2c47] font-[Playfair Display] italic text-[24px] md:text-[32px]">
        The storyboard reveals the breadth of our craft.
      </h2>

      {/* Brush stroke */}
      <div className="flex justify-center mt-3 mb-10">
        <img
          src="/Brush.svg"
          alt="brush stroke"
          className="w-[380px] md:w-[600px]"
        />
      </div>

      {/* Cards Container */}
      <div className="flex flex-wrap justify-center gap-8 mt-40 mb-20">
        {/* ===== Card 1 ===== */}
        <Link
          to="/filmproduction"
          className="relative rounded shadow-xl w-[250px] rotate-[-3deg] pb-6 hover:scale-105 transition-transform duration-300 block"
        >
          <img
            src="/FilmProductionTape.png"
            alt="tape"
            className="absolute -top-1 left-1/4 -translate-x-1/2 w-[100px] opacity-90"
          />
          <img
            src="/FilmProduction.png"
            alt="Film Production"
            className="w-full h-[330px] object-cover"
          />
        </Link>

        {/* ===== Card 2 ===== */}
        <Link
          to="/branding"
          className="relative rounded shadow-xl w-[250px] rotate-[-5deg] pb-6 hover:scale-105 transition-transform duration-300 block"
        >
          <img
            src="/BrandingTape.png"
            alt="tape"
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-[100px] opacity-90"
          />
          <img
            src="/Branding.png"
            alt="Branding"
            className="w-full h-[330px] object-cover"
          />
        </Link>

        {/* ===== Card 3 ===== */}
        <Link
          to="/artcuration"
          className="relative rounded shadow-xl w-[250px] rotate-[3deg] pb-6 hover:scale-105 transition-transform duration-300 block"
        >
          <img
            src="/ArtCurationTape.png"
            alt="tape"
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-[100px] opacity-90"
          />
          <img
            src="/ArtCuration.png"
            alt="Art Curation"
            className="w-full h-[330px] object-cover"
          />
        </Link>
      </div>

      {/* Bottom Border */}
      <div className="w-full mt-10">
        <img
          src="/BottomBorder.svg"
          alt="bottom border"
          className="w-full object-cover"
        />
      </div>
    </section>
  );
}
