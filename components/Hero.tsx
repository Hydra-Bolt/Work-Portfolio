'use client';

import Image from "next/image";
import React from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/constants";
import { useSmoothScroll } from "@/hooks/useUtils";
import { Typography } from "./ui/Typography";
import { Section } from "./ui/Section";

const Hero = () => {
  const { scrollToElement } = useSmoothScroll();

  const handleScrollToWorks = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    scrollToElement('works');
  };

  return (
    <Section className="flex flex-col items-center min-h-[80vh]">
      <div className="flex flex-col md:flex-row items-center mx-auto md:text-left max-w-screen-xl ml-auto mt-12">
        <div className="flex flex-col w-4/4 md:w-3/4 md:items-start">
          <Typography variant="h1" className="mb-4">
            Hey, I&apos;m <span className="text-primary">{PERSONAL_INFO.name.split(' ')[0]}</span>
          </Typography>
          
          <Typography variant="body" className="mt-4">
            A {PERSONAL_INFO.location}-based {PERSONAL_INFO.title} specializing in AI-powered
            software solutions. Passionate about creating innovative, scalable, and
            efficient tools that redefine user experiences across platforms.
          </Typography>
          
          <Typography variant="bodySmall" className="mt-4">
            Currently a student at {PERSONAL_INFO.university} and a freelancer on{" "}
            <a 
              href={SOCIAL_LINKS.fiverr.href} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#1DBF73] hover:underline transition-colors duration-300"
            >
              Fiverr
            </a>
          </Typography>
        </div>
        
        <div className="md:mt-0 md:w-1/2 flex justify-center">
          <Image
            className="h-full max-w-xs md:max-w-sm"
            src="/muneeb-modified.png"
            alt={PERSONAL_INFO.name}
            width={300}
            height={300}
            priority
          />
        </div>
      </div>
      
      <div className="mt-auto mb-4 justify-center hidden md:block">
        <a 
          href="#works" 
          className="animate-bounce text-4xl text-white transition-colors duration-300 hover:text-primary" 
          onClick={handleScrollToWorks}
          aria-label="Scroll to work section"
        >
          ↓
        </a>
      </div>
    </Section>
  );
};

export default Hero;
