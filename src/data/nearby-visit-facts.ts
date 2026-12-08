import { reviewSource } from './place-visits';

interface VisitFacts {
  hours?: string;
  fees?: string;
  operator?: string;
  information?: string;
}

export const nearbyVisitFacts: Record<string, { en: VisitFacts; kn: VisitFacts }> = {
  'mirjan-fort': {
    en: { hours: '09:00–17:00, according to Karnataka Tourism.', fees: 'Free entry. Donations are accepted.', information: 'https://karnatakatourism.org/en/attractions/mirjan-fort/' },
    kn: { hours: 'ಕರ್ನಾಟಕ ಪ್ರವಾಸೋದ್ಯಮದ ಪ್ರಕಾರ 09:00–17:00.', fees: 'ಪ್ರವೇಶ ಉಚಿತ. ದೇಣಿಗೆ ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ.', information: 'https://karnatakatourism.org/en/attractions/mirjan-fort/' },
  },
  'dandeli-crocodile-park': {
    en: { hours: 'Daily 08:00–18:00, according to Karnataka Tourism.', fees: '₹50 per adult and ₹20 per child.' },
    kn: { hours: 'ಕರ್ನಾಟಕ ಪ್ರವಾಸೋದ್ಯಮದ ಪ್ರಕಾರ ಪ್ರತಿದಿನ 08:00–18:00.', fees: 'ವಯಸ್ಕರಿಗೆ ತಲಾ ₹50 ಮತ್ತು ಮಕ್ಕಳಿಗೆ ತಲಾ ₹20.' },
  },
  'idagunji-temple': {
    en: { hours: '06:00–13:00 and 15:00–20:30.', operator: 'Shree Vinayaka Devaru temple office', information: 'https://www.idagunjidevaru.com/details.php' },
    kn: { hours: '06:00–13:00 ಮತ್ತು 15:00–20:30.', operator: 'ಶ್ರೀ ವಿನಾಯಕ ದೇವರು ದೇವಾಲಯದ ಕಚೇರಿ', information: 'https://www.idagunjidevaru.com/details.php' },
  },
  'oyster-rock-lighthouse': {
    en: { operator: 'Directorate General of Lighthouses and Lightships', information: 'https://lighthouse.nic.in/node/248/', fees: 'Use the lighthouse ticket portal to check admission and arrange the boat separately.' },
    kn: { operator: 'ದೀಪಸ್ತಂಭಗಳು ಮತ್ತು ದೀಪನೌಕೆಗಳ ಮಹಾನಿರ್ದೇಶನಾಲಯ', information: 'https://lighthouse.nic.in/node/248/', fees: 'ಪ್ರವೇಶದ ದರವನ್ನು ದೀಪಸ್ತಂಭದ ಟಿಕೆಟ್ ತಾಣದಲ್ಲಿ ನೋಡಿ. ದೋಣಿಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಏರ್ಪಡಿಸಿ.' },
  },
};

export const nearbyReviews: Record<string, { score: number; count: number; url: string }> = {
  'mirjan-fort': { score: 4.3, count: 14500, url: reviewSource.resort },
  'belekan-beach': { score: 4.4, count: 543, url: reviewSource.resort },
  'gogarbha-shiva-cave': { score: 4.4, count: 1039, url: reviewSource.resort },
};
