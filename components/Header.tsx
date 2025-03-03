"use client";
import React, { useState } from "react";
import TransitionLink from "./ui/TransitionLink";
import Link from "next/link";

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
    <header className="flex justify-between mt-2 mb-5 md:mt-10 relative bg-[#171717] text-[#dfd3c3]">
      <TransitionLink href="/" className="text-3xl" transitionColor="#ECE03A">
        Muneeb Ahmed
      </TransitionLink>
      <div className="md:hidden relative">
        <button
          onClick={toggleMenu}
          className="px-3 py-2 border-none rounded cursor-pointer bg-[#171717] text-[#dfd3c3]"
        >
          ☰
        </button>
        <div
          className={`absolute right-0 top-full z-50 mt-2 bg-[#171717] shadow-lg rounded flex flex-col transition-all duration-300 ease-in-out ${
            isOpen ? "opacity-100 max-h-screen" : "opacity-0 max-h-0 overflow-hidden"
          }`}
        >
          <Link href="/#works" className="px-4 py-2 hover:text-[#ECE03A] transition-colors duration-300">
            Work
          </Link>
          <TransitionLink href="/about" className="px-4 py-2 hover:text-[#ECE03A] transition-colors duration-300">
            About
          </TransitionLink>
          <button
            onClick={downloadResume}
            className="px-4 py-2 text-left hover:text-[#ECE03A] transition-colors duration-300"
          >
            Resume
          </button>
        </div>
      </div>
      <div className="hidden md:flex md:flex-row items-center">
        <Link href="/#works" className="mr-5 hover:text-[#ECE03A] transition-colors duration-300">
          Work
        </Link>
        <TransitionLink href="/about" className="mr-5 hover:text-[#ECE03A] transition-colors duration-300">
          About
        </TransitionLink>
        <button
          onClick={downloadResume}
          className="mr-5 border-none rounded cursor-pointer hover:text-[#ECE03A] transition-colors duration-300"
        >
          Resume
        </button>
      </div>
    </header>
  );
};

export default Header;
