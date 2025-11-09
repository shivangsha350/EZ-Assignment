import React from "react";

export default function AboutSection() {
    return (
        <section
            className="relative min-h-screen w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-16 overflow-hidden  bg-cover bg-center"
            style={{
                backgroundImage: "url('/bg-texture.png')", // your texture background
            }}
        >
            {/* ===== LEFT SIDE CONTENT ===== */}
            <div className="w-full md:w-1/2 text-center md:text-left mb-10 md:mb-0">
                {/* Heading */}
                <h2 className="text-[#2c2c2c] text-[22px] sm:text-[26px] md:text-[30px] font-serif mb-3">
                    A montage of familiar faces and names.
                </h2>

                {/* Paragraph */}
                <p className="text-[#444] text-[15px] sm:text-[16px] leading-[1.8] max-w-[420px] mx-auto md:mx-0 mb-10">
                    Some stories come from the biggest names. Others begin with bold,
                    rising voices. We’ve been fortunate to walk alongside both – listening,
                    creating, and building stories that matter.
                </p>

                {/* Stats Cards */}
               <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-10">

  {/* Card 1 */}
  <div className="relative bg-[#f5e8c8] w-[180px] h-[180px] rounded-lg shadow-xl rotate-[5deg] flex flex-col justify-center items-center">
    <p className="text-[#1b3c70] text-4xl font-semibold">85+</p>
    <p className="text-[#d46a42] text-md mt-1">Projects</p>
  </div>

  {/* Card 2 */}
  <div className="relative bg-[#f5e8c8] w-[180px] h-[180px] rounded-lg shadow-xl rotate-[5deg] flex flex-col justify-center items-center">
    <p className="text-[#1b3c70] text-4xl font-semibold">50+</p>
    <p className="text-[#d46a42] text-md mt-1">Happy Clients</p>
  </div>

  {/* Card 3 */}
  <div className="relative bg-[#f5e8c8] w-[180px] h-[180px] rounded-lg shadow-xl rotate-[6deg] flex flex-col justify-center items-center">
    <p className="text-[#1b3c70] text-4xl font-semibold">10+</p>
    <p className="text-[#d46a42] text-md mt-1">Experts Team</p>
  </div>

</div>


            </div>

            {/* ===== RIGHT SIDE CONTENT ===== */}
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-end text-center md:text-right relative">
                {/* Script Font Quote */}
                <p className="text-[#1c2b4a] italic font-[Dancing Script] text-[22px] sm:text-[26px] md:text-[30px] leading-[1.6] max-w-[550px] mb-10">
                    Every project is more than just a brief – <br />
                    it’s a new chapter waiting to be written. <br />
                    Together, we’ve crafted tales that inspire, <br />
                    connect, and endure.
                </p>

                {/* Curved Logos Illustration */}
                <div className="relative mt-8">
                    <img
                        src="/Brandlogos.png"
                        alt="Brand Curve"
                        className="w-[500px] sm:w-[600px] md:w-[680px]"
                    />
                    <img
                        src="/Mountains.png"
                        alt="Mountain Illustration"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[260px] sm:w-[320px] md:w-[460px]"
                    />
                </div>
            </div>
        </section>
    );
}
