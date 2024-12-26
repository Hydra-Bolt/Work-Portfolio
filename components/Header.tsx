"use client";
import React, { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Muneeb_Ahmed_Resume.pdf";
    link.click();
  };

  return (
    <header className="flex justify-between mt-2 mb-5 md:mt-10 relative">
      <div className="text-3xl">Muneeb Ahmed</div>
      <div className="md:hidden relative">
        <button
          onClick={toggleMenu}
          className="px-3 py-2 border-none rounded cursor-pointer"
        >
          ☰
        </button>
        {isOpen && (
          <div className="absolute right-0 top-full z-50 mt-2 bg-white shadow-lg rounded flex flex-col">
            <a href="#work" className="px-4 py-2 hover:bg-gray-200">
              Work
            </a>
            <a href="#about" className="px-4 py-2 hover:bg-gray-200">
              About
            </a>
            <button
              onClick={downloadResume}
              className="px-4 py-2 text-left hover:bg-gray-200"
            >
              Resume
            </button>
          </div>
        )}
      </div>
      <div className="hidden md:flex md:flex-row items-center">
        <a href="#work" className="mr-5">
          Work
        </a>
        <a href="#about" className="mr-5">
          About
        </a>
        <button
          onClick={downloadResume}
          className="mr-5 border-none rounded cursor-pointer"
        >
          Resume
        </button>
      </div>
    </header>
  );
};

export default Header;
