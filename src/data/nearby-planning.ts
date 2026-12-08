import data from './nearby-planning.json';
import type { Language } from './nearby';

interface PlanningCopy {
  base: string;
  terrain: string;
  tip: string;
}

export const nearbyPlanning: Partial<Record<string, Record<Language, PlanningCopy> & { duration: string }>> = data;

export const planningLabels = {
  en: {
    intro: 'Exploring the site',
    advice: 'Plan your visit',
    features: 'What stands out',
    instance: 'Suggested time on site',
    minutes: 'minutes',
    footing: 'Approach and footing',
    window: 'Suggested visit window',
    costs: 'Costs to plan for',
    admission: 'Admissions and charges',
    essentials: 'Before you set out',
    stay: 'Where to base yourself',
    lodging: 'For an overnight trip, use this area as your base and arrange transport to the entrance separately.',
    reviews: 'Visitor ratings and reviews',
    readReviews: 'Open the place on Google Maps',
    shortFaq: 'How long should I allow here?',
    baseFaq: 'Where should I stay for a visit?',
    timingSource: 'Published visitor information',
  },
  kn: {
    intro: 'ತಾಣದ ಪರಿಚಯ',
    advice: 'ಭೇಟಿಯ ಯೋಜನೆ',
    features: 'ಗಮನಿಸಬೇಕಾದ ವಿಶೇಷತೆ',
    instance: 'ತಾಣದಲ್ಲಿ ಕಳೆಯಲು ಸೂಕ್ತ ಸಮಯ',
    minutes: 'ನಿಮಿಷ',
    footing: 'ಪ್ರವೇಶ ಮತ್ತು ನೆಲದ ಸ್ವರೂಪ',
    window: 'ಭೇಟಿಗೆ ಸೂಕ್ತ ಸಮಯ',
    costs: 'ಯೋಜಿಸಬೇಕಾದ ವೆಚ್ಚಗಳು',
    admission: 'ಪ್ರವೇಶ ಮತ್ತು ಶುಲ್ಕಗಳು',
    essentials: 'ಹೊರಡುವ ಮೊದಲು',
    stay: 'ವಾಸ್ತವ್ಯಕ್ಕೆ ಸೂಕ್ತ ಪ್ರದೇಶ',
    lodging: 'ರಾತ್ರಿ ತಂಗುವ ಪ್ರವಾಸಕ್ಕೆ ಈ ಪ್ರದೇಶವನ್ನು ಆಯ್ದುಕೊಳ್ಳಿ. ಪ್ರವೇಶದವರೆಗೆ ವಾಹನ ವ್ಯವಸ್ಥೆ ಪ್ರತ್ಯೇಕವಾಗಿ ಮಾಡಿ.',
    reviews: 'ಸಂದರ್ಶಕರ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ವಿಮರ್ಶೆಗಳು',
    readReviews: 'ತಾಣವನ್ನು ಗೂಗಲ್ ನಕ್ಷೆಯಲ್ಲಿ ತೆರೆಯಿರಿ',
    shortFaq: 'ಇಲ್ಲಿ ಎಷ್ಟು ಸಮಯ ಇಡಬೇಕು?',
    baseFaq: 'ಭೇಟಿಗೆ ಎಲ್ಲಿ ತಂಗಬೇಕು?',
    timingSource: 'ಪ್ರಕಟಿಸಿದ ಸಂದರ್ಶಕರ ಮಾಹಿತಿ',
  },
};
