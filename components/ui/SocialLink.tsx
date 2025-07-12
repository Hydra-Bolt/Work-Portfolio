import { cn } from '@/lib/utils';
import { GitHubIcon, LinkedInIcon, InstagramIcon, EnvelopeIcon, FiverrIcon } from './SocialIcons';

interface SocialLinkProps {
  href: string;
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

const getIconComponent = (src: string, alt: string, size: number) => {
  switch (src) {
    case '/github.svg':
      return <GitHubIcon size={size} className="hover:scale-110" />;
    case '/linkedin.svg':
      return <LinkedInIcon size={size} className="hover:scale-110" />;
    case '/instagram.svg':
      return <InstagramIcon size={size} className="hover:scale-110" />;
    case '/envelope.svg':
      return <EnvelopeIcon size={size} className="hover:scale-110" />;
    case '/fiverr.svg':
      return <FiverrIcon size={size} className="hover:scale-110" />;
    default:
      // Fallback to a generic icon or return null
      return <div className="w-7 h-7 bg-current rounded-full" />;
  }
};

export const SocialLink: React.FC<SocialLinkProps> = ({
  href,
  src,
  alt,
  size = 28,
  className
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      'transition-colors duration-300 text-foreground hover:text-primary',
      className
    )}
  >
    {getIconComponent(src, alt, size)}
  </a>
);
