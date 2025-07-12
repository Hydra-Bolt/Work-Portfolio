"use client";

import { SOCIAL_LINKS } from "@/lib/constants";
import { SocialLink } from "./ui/SocialLink";
import { Typography } from "./ui/Typography";
import { Card } from "./ui/Card";
import { GitHubIcon, EnvelopeIcon } from "./ui/SocialIcons";

interface ContactCardProps {
  href: string;
  src: string;
  alt: string;
  text: string;
}

const getContactIcon = (src: string, alt: string) => {
  switch (src) {
    case '/github.svg':
      return <GitHubIcon size={28} />;
    case '/envelope.svg':
      return <EnvelopeIcon size={28} />;
    default:
      return <div className="w-7 h-7 bg-current rounded-full" />;
  }
};

const ContactCard = ({ href, src, alt, text }: ContactCardProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="relative w-[350px] h-[250px] flex items-center justify-center group text-foreground"
  >
    <Card 
      className="absolute inset-0 z-10 transform transition-transform duration-100 group-hover:translate-x-0 group-hover:translate-y-0 -translate-x-2 -translate-y-2 flex flex-col items-center justify-center"
      variant="elevated"
    >
      {getContactIcon(src, alt)}
      <Typography variant="h5" className="mt-3">
        {text}
      </Typography>
    </Card>
    <div className="absolute inset-0 bg-primary rounded-lg z-0"></div>
  </a>
);

const Footer = () => {
  const mobileSocialLinks = [
    SOCIAL_LINKS.instagram,
    SOCIAL_LINKS.fiverr,
    SOCIAL_LINKS.linkedin,
    SOCIAL_LINKS.github,
    SOCIAL_LINKS.email,
  ];

  const desktopSocialLinks = [
    SOCIAL_LINKS.instagram,
    SOCIAL_LINKS.fiverr,
    SOCIAL_LINKS.linkedin,
  ];

  return (
    <footer className="bg-card text-white text-start flex flex-col">
      <div className="bg-card text-white flex flex-col md:flex-row justify-between px-20 pt-20 space-y-8 md:space-y-0">
        <div className="flex flex-col text-center md:text-start justify-center items-center md:items-start">
          <Typography variant="h2">Get in Touch</Typography>
          <Typography variant="h5" color="secondary">
            Stay Connected and Explore My Work
          </Typography>
          
          <div className="flex justify-center md:justify-start space-x-4 mt-4">
            {/* Mobile: Show all social links */}
            <div className="flex md:hidden space-x-4">
              {mobileSocialLinks.map((link) => (
                <SocialLink key={link.alt} {...link} />
              ))}
            </div>
            
            {/* Desktop: Show limited social links */}
            <div className="hidden md:flex space-x-4">
              {desktopSocialLinks.map((link) => (
                <SocialLink key={link.alt} {...link} />
              ))}
            </div>
          </div>
        </div>
        
        {/* Desktop contact cards */}
        <div className="hidden md:flex space-x-4">
          <ContactCard
            href={SOCIAL_LINKS.github.href}
            src={SOCIAL_LINKS.github.src}
            alt={SOCIAL_LINKS.github.alt}
            text="Hydra-bolt"
          />
          <ContactCard
            href={SOCIAL_LINKS.email.href}
            src={SOCIAL_LINKS.email.src}
            alt={SOCIAL_LINKS.email.alt}
            text="muneeb.aidev"
          />
        </div>
      </div>
      
      <div className="w-full text-center mt-8 py-4">
        <Typography variant="small">
          Made with Next.js - <a href={SOCIAL_LINKS.github.href} className="underline hover:text-primary transition-colors duration-300">View on GitHub</a>
        </Typography>
      </div>
    </footer>
  );
};

export default Footer;
