import { useState } from "react";
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";
// Use FaButterfly from 'react-icons/fa' (common) -- this should exist
// import { FaButterfly } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full  py-5 px-6 md:px-12 flex justify-between items-center relative p-0 m-0">
      
<img
  src="/VFilms Logo.png"
  alt="Varun Tyagi Logo"
  className="w-[120px] md:w-[150px] object-contain"
/>


      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 items-center text-sm text-[#444] font-light tracking-[0.5px]">
        <li className="cursor-pointer hover:text-[#1b3c70]">Services</li>
        <li className="cursor-pointer hover:text-[#1b3c70]">Their Stories</li>
        <li className="cursor-pointer hover:text-[#1b3c70]">Our Story</li>
        <li className="cursor-pointer hover:text-[#1b3c70]">Varnan</li>
<button className="flex items-center gap-3 bg-[#ec6a3d] text-white px-8 py-5 rounded-full text-sm sm:text-base hover:bg-[#d95e34] transition-all duration-200">
  Let’s Talk
  <img
    src="/Mail-removebg-preview.png"
    alt="mail icon"
    className="w-[50px] h-9"
  />
</button>
<button className="flex items-center gap-3  text-white px-8 py-5 rounded-full text-sm sm:text-base ">

  <img
    src="/Vector.png"
    alt="mail icon"
    className="w-[50px] h-8"
  />
</button>



        {/* Butterfly icon: using FaButterfly */}
        {/* <FaButterfly className="text-[#444] text-xl opacity-90" /> */}
      </ul>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        {open ? (
          <RxCross1
            onClick={() => setOpen(false)}
            className="text-2xl cursor-pointer"
            aria-label="Close menu"
          />
        ) : (
          <RxHamburgerMenu
            onClick={() => setOpen(true)}
            className="text-2xl cursor-pointer"
            aria-label="Open menu"
          />
        )}
      </div>

      {/* Mobile Menu Drawer */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-[#faf2eb] shadow-md py-6 flex flex-col items-center gap-6 text-sm tracking-[0.5px] z-30">
          <p className="cursor-pointer">Services</p>
          <p className="cursor-pointer">Their Stories</p>
          <p className="cursor-pointer">Our Story</p>
          <p className="cursor-pointer">Yarnan</p>

          <button className="bg-[#ec6a3d] text-white px-6 py-2 rounded-full text-xs">
            Let’s Talk 😊
          </button>

          <FaButterfly className="text-[#444] text-2xl" />
        </div>
      )}
    </nav>
  );
}
