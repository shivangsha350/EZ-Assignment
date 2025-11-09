import React from "react";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden  bg-cover bg-center px-6 md:px-12 py-10"
      style={{
        backgroundImage: "url('/bg-texture.png')", // background texture
      }}
    >
      {/* ===== PAPER NOTE ===== */}
      <div className="absolute top-[10%] left-[7%] max-w-[340px] md:max-w-[400px] rotate-[-4deg] z-20">
        <img
          src="/QUOTE.png"
          alt="Paper Note"
          className="w-full h-auto drop-shadow-lg"
        />        {/* <div className="absolute inset-0 flex items-center justify-center p-6">
          <p className="text-[#333] text-[15px] md:text-[17px] leading-relaxed font-serif">
            Some craft films. Some build brands. Some curate art. We bring it
            all together — a collective of storytellers driven by one belief:
            every project deserves to be more than just a message; it should
            become a masterpiece.
            <br />
            <br />
            From first spark to final frame, from raw ideas to timeless visuals
            — we shape stories that stay with you.
          </p>
        </div> */}

      </div>

      {/* ===== INDIA GATE ===== */}
      <img
        src="/INDIAGATE.svg"
        alt="India Gate"
        className="absolute bottom-[12%] left-[9%] w-[180px] md:w-[220px] opacity-95"
      />

      {/* ===== BRANDING EXPERTS ===== */}
      {/* <div className="absolute bottom-[30%] left-[25%] flex flex-col items-center gap-1">
        <img
          src="/branding-icon.png"
          alt="Branding Icon"
          className="w-[60px] mb-1"
        />
        <p className="text-[#1c2b4a] italic text-[16px] font-[Dancing Script]">
          Branding Experts
        </p>
      </div> */}

      {/* ===== SILHOUETTES GROUP ===== */}
<div className="relative flex items-end justify-center w-full mt-[240px] md:mt-[300px] z-10">
  <img
    src="/Group_people.svg"
    alt="Team Silhouettes"
    className="w-[70%] md:w-[50%] max-w-[700px] mx-auto translate-x-4 md:translate-x-55"
  />
</div>


      {/* ===== ARROWS & LABELS ===== */}
      <div>
        <p className="absolute top-[14%] right-[26%] italic text-[25px] font-[Dancing Script] text-[#1c2b4a]">
  Film Makers
</p>
<img
  src="/filmmaker.svg"
  alt="Arrow"
  className="absolute top-[18%] right-[22%] w-[100px]"
/>


      
        <p className="absolute top-[70%] right-[55%] italic text-[25px] font-[Dancing Script] text-[#1c2b4a]">
  Branding experts
</p>
<img
  src="/BrandingArrow.svg"
  alt="Arrow"
  className="absolute top-[55%] right-[55%] w-[100px]"
/>


        <p className="absolute top-[15%] right-[0%] italic text-[25px] font-[Dancing Script] text-[#1c2b4a]">
          Art Creators
        </p>
        <img
          src="/Arrow.svg"
          alt="Arrow"
          className="absolute top-[20%] right-[0%] w-[100px]"
        />
      </div>

      {/* ===== BOTTOM TEXT & BUTTON ===== */}
      <div className="absolute bottom-[8%] flex flex-col items-center justify-center text-center">
        <h2 className="text-[#3b3b3b] text-[20px] sm:text-[24px] md:text-[26px] mb-4 font-serif">
          Take a closer look at the stories V bring to life.
        </h2>
        <button className="bg-[#e76b45] hover:bg-[#c75a38] transition-all text-white font-medium px- py-2 rounded-full shadow-md">
          View Portfolio
        </button>
      </div>
    </section>
  );
}
