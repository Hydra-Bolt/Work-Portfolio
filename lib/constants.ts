export const SOCIAL_LINKS = {
  instagram: {
    href: 'https://www.instagram.com/yoip20022',
    src: '/instagram.svg',
    alt: 'Instagram',
  },
  fiverr: {
    href: 'https://www.fiverr.com/muneeb_ahmed43',
    src: '/fiverr.svg',
    alt: 'Fiverr',
  },
  linkedin: {
    href: 'https://www.linkedin.com/in/muneeb-ahmed-340277fscsin/',
    src: '/linkedin.svg',
    alt: 'LinkedIn',
  },
  github: {
    href: 'https://github.com/Hydra-Bolt',
    src: '/github.svg',
    alt: 'GitHub',
  },
  email: {
    href: 'mailto:muneeb.aidev@gmail.com',
    src: '/envelope.svg',
    alt: 'Email',
  },
} as const;

export const NAVIGATION_ITEMS = [
  { label: 'Work', href: '/#works' },
  { label: 'Blog', href: '/blogs' },
  { label: 'About', href: '/about' },
  { label: 'Resume', action: 'download' },
] as const;

export const PERSONAL_INFO = {
  name: 'Muneeb Ahmed',
  title: 'AI Engineer',
  location: 'Karachi',
  university: 'NED University',
  email: 'muneeb.aidev@gmail.com',
  resumePath: '/resume.pdf',
  resumeFileName: 'Muneeb_Ahmed_Resume.pdf',
} as const;
