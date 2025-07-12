import { PERSONAL_INFO } from '@/lib/constants';

export const useDownloadResume = () => {
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.resumePath;
    link.download = PERSONAL_INFO.resumeFileName;
    link.click();
  };

  return { downloadResume };
};

export const useSmoothScroll = () => {
  const scrollToElement = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return { scrollToElement };
};
