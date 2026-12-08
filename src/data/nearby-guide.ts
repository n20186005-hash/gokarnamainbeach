import content from './nearby-guide-content.json';
import type { Language } from './nearby';

interface GuideCopy {
  background: string;
  walk: string;
  question: string;
  answer: string;
}

export const nearbyGuideContent: Partial<Record<string, Record<Language, GuideCopy>>> = content;

export const nearbyGuideLabels = {
  en: {
    management: 'Site management',
    access: 'Visitor access and contacts',
    background: 'Background and what to look for',
    listing: 'Google Maps listing for these reviews',
    navigation: 'Address and map',
    nearby: 'Explore nearby places',
    all: 'See all nearby guides',
  },
  kn: {
    management: 'ತಾಣದ ನಿರ್ವಹಣೆ',
    access: 'ಸಂದರ್ಶಕರ ಪ್ರವೇಶ ಮತ್ತು ಸಂಪರ್ಕ',
    background: 'ಹಿನ್ನೆಲೆ ಮತ್ತು ಗಮನಿಸಬೇಕಾದ ಅಂಶಗಳು',
    listing: 'ಈ ವಿಮರ್ಶೆಗಳ ಗೂಗಲ್ ನಕ್ಷೆ ತಾಣ',
    navigation: 'ವಿಳಾಸ ಮತ್ತು ನಕ್ಷೆ',
    nearby: 'ಸಮೀಪದ ತಾಣಗಳ ಭೇಟಿ',
    all: 'ಸಮೀಪದ ಎಲ್ಲ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ನೋಡಿ',
  },
};

interface GuidePhoto {
  en: string;
  kn: string;
  source: string;
}

export const additionalNearbyPhotos: Partial<Record<string, GuidePhoto>> = {
  'yana-caves': {
    en: 'Yana’s dark limestone rock formations',
    kn: 'ಯಾಣದ ಸುಣ್ಣಕಲ್ಲಿನ ಕಪ್ಪು ಶಿಲೆಗಳು',
    source: 'https://www.captureatrip.com/blog/things-to-do-in-gokarna',
  },
  'aghanashini-estuary': {
    en: 'Ferry crossing the Aghanashini Estuary',
    kn: 'ಅಘನಾಶಿನಿ ನದೀಮುಖವನ್ನು ದಾಟುವ ದೋಣಿ',
    source: 'https://sandrp.in/2020/03/31/people-of-the-free-flowing-aghanashini/',
  },
  'nirvana-beach': {
    en: 'Open sand at Nirvana Beach',
    kn: 'ನಿರ್ವಾಣ ಕಡಲತೀರದ ತೆರೆದ ಮರಳು',
    source: 'https://www.tripoto.com/karnataka/trips/nirvana-beach-a-untouched-and-hidden-gem-5eb230ec5998f',
  },
};
