"use client";
import React, { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { NAVIGATION_ITEMS, PERSONAL_INFO } from "@/lib/constants";
import { useDownloadResume } from "@/hooks/useUtils";
import TransitionLink from "./ui/TransitionLink";
import { Typography } from "./ui/Typography";
import ThemeToggle from "./ui/ThemeToggle";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { downloadResume } = useDownloadResume();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavClick = (item: typeof NAVIGATION_ITEMS[number]) => {
    if ('action' in item && item.action === 'download') {
      downloadResume();
    }
    setIsOpen(false);
  };

  const navItemClass = "transition-colors duration-300 hover:text-primary";

  return (
    <header className="flex justify-between mt-2 mb-5 md:mt-10 relative">
      <TransitionLink 
        href="/" 
        transitionColor="#ECE03A"
        effect="shutter"
        transitionDuration={900}
      >
        <Typography variant="h4" color="primary" as="span">
          {PERSONAL_INFO.name}
        </Typography>
      </TransitionLink>
      
      {/* Mobile Menu */}
      <div className="md:hidden relative flex items-center gap-2">
        <ThemeToggle className="border-none bg-transparent" />
        <button
          onClick={toggleMenu}
          className="px-3 py-2 border-none rounded cursor-pointer bg-transparent text-text-primary"
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <div
          className={cn(
            "absolute right-0 top-full z-50 mt-2 bg-neutral-900 shadow-lg rounded flex flex-col transition-all duration-300 ease-in-out",
            isOpen ? "opacity-100 max-h-screen" : "opacity-0 max-h-0 overflow-hidden"
          )}
        >
          {NAVIGATION_ITEMS.map((item) => (
            <React.Fragment key={item.label}>
              {'href' in item ? (
                item.href.startsWith('/#') ? (
                  <Link 
                    href={item.href} 
                    className={cn("px-4 py-2", navItemClass)}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <TransitionLink 
                    href={item.href} 
                    className={cn("px-4 py-2", navItemClass)}
                    effect={item.href === '/about' ? 'shutter' : 'slide'}
                    transitionDuration={item.href === '/about' ? 1000 : 800}
                  >
                    {item.label}
                  </TransitionLink>
                )
              ) : (
                <button
                  onClick={() => handleNavClick(item)}
                  className={cn("px-4 py-2 text-left", navItemClass)}
                >
                  {item.label}
                </button>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Desktop Menu */}
      <nav className="hidden md:flex md:flex-row items-center gap-4">
        <div className="flex items-center">
          {NAVIGATION_ITEMS.map((item) => (
            <React.Fragment key={item.label}>
              {'href' in item ? (
                item.href.startsWith('/#') ? (
                  <Link 
                    href={item.href} 
                    className={cn("mr-5", navItemClass)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <TransitionLink 
                    href={item.href} 
                    className={cn("mr-5", navItemClass)}
                    effect={item.href === '/about' ? 'shutter' : 'slide'}
                    transitionDuration={item.href === '/about' ? 1000 : 800}
                  >
                    {item.label}
                  </TransitionLink>
                )
              ) : (
                <button
                  onClick={() => handleNavClick(item)}
                  className={cn("mr-5 border-none rounded cursor-pointer bg-transparent", navItemClass)}
                >
                  {item.label}
                </button>
              )}
            </React.Fragment>
          ))}
        </div>
        <ThemeToggle />
      </nav>
    </header>
  );
};

export default Header;
