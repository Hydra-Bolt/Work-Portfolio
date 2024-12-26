"use client";

import Image from "next/image";

interface SocialLinkProps {
  href: string;
  src: string;
  alt: string;
}

const SocialLink = ({ href, src, alt }: SocialLinkProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-[#ECE03A]"
  >
    <Image
      src={src}
      alt={alt}
      width={28}
      height={28}
      className="hover:fill-current hover:text-[#ECE03A]"
    />
  </a>
);

interface CardProps {
  href: string;
  src: string;
  alt: string;
  text: string;
}

const Card = ({ href, src, alt, text }: CardProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="relative w-[350px] h-[250px] flex items-center justify-center"
  >
    <div className="absolute inset-0 bg-[#1E232D] rounded-lg text-2xl text-center flex flex-col items-center justify-center z-10 transform transition-transform duration-100 hover:translate-x-0 hover:translate-y-0 -translate-x-2 -translate-y-2">
      <Image src={src} alt={alt} width={28} height={28} />
      <div className="mt-3">{text}</div>
    </div>
    <div className="absolute inset-0 bg-[#ECE03A] rounded-lg text-2xl text-center flex items-center justify-center z-0"></div>
  </a>
);

const Footer = () => {
  return (
    <footer className="bg-[#181C24] text-white text-start flex flex-col">
      <div className="bg-[#181C24] text-white flex flex-col md:flex-row justify-between px-20 pt-20 space-y-8 md:space-y-0">
      <div className="flex flex-col text-center md:text-start justify-center items-center md:items-start">
        <div className="text-5xl">Get in Touch</div>
        <div className="text-2xl">Stay Connected and Explore My Work</div>
        <div className="text-sm flex justify-center md:justify-start space-x-4 mt-4">
          <SocialLink
            href="https://www.instagram.com/yoip20022"
            src="/instagram.svg"
            alt="Instagram"
          />
          <SocialLink
            href="https://www.fiverr.com/muneeb_ahmed43"
            src="/fiverr.svg"
            alt="Fiverr"
          />
          <SocialLink
            href="https://www.linkedin.com/in/muneeb-ahmed-340277fscsin/"
            src="/linkedin.svg"
            alt="LinkedIn"
          />
          <div className="flex md:hidden space-x-4">
            <SocialLink
              href="https://github.com/Hydra-Bolt"
              src="/github.svg"
              alt="GitHub"
            />
            <SocialLink
              href="mailto:muneeb.aidev@gmail.com"
              src="/envelope.svg"
              alt="Email"
            />
          </div>
        </div>
      </div>
      <div className="hidden md:flex space-x-4">
        <Card
          href="https://github.com/Hydra-Bolt/https://github.com/Hydra-Bolt/Work-Portfolio"
          src="/github.svg"
          alt="GitHub"
          text="Hydra-bolt"
        />
        <Card
          href="mailto:muneeb.aidev@gmail.com"
          src="/envelope.svg"
          alt="Email"
          text="muneeb.aidev"
        />
      </div>
      </div>
      <div className="w-full text-center mt-8">
        <p className="text-sm">
          Made with Next.js - <a href="https://github.com/Hydra-Bolt" className="underline">View on GitHub</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
