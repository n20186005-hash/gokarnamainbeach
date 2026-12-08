import data from './nearby.json';

export type Language = 'en' | 'kn';
type Group = 'aghanashini' | 'heritage' | 'honnavar' | 'inland' | 'coast' | 'karwar';

export interface NearbyPlace {
  slug: string;
  group: Group;
  source: string;
  photo?: string;
  en: PlaceCopy;
  kn: PlaceCopy;
}

interface PlaceCopy {
  name: string;
  area: string;
  description: string;
  arrival: string;
  photoTip: string;
  context?: string;
  mapName?: string;
}

export const nearbyPlaces = data as NearbyPlace[];
export const nearbyPath = (lang: Language, slug = '') =>
  `${lang === 'en' ? '/en/nearby/' : '/nearby/'}${slug ? slug + '/' : ''}`;
export const nearbyAlternates = (slug = '') => [
  { lang: 'kn-IN', href: nearbyPath('kn', slug) },
  { lang: 'en', href: nearbyPath('en', slug) },
  { lang: 'x-default', href: nearbyPath('kn', slug) },
];
export const placeMap = (name: string, area: string, lang: Language) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${area}, Uttara Kannada, Karnataka`)}&hl=${lang}`;

export const nearbyLabels = {
  en: {
    title: 'Places to visit around Gokarna',
    description: 'Choose a coastal stop, temple, fort, mangrove visit or inland day trip from Gokarna, with directions and planning tips for each place.',
    groups: { aghanashini: 'Aghanashini Estuary and the Kumta coast', coast: 'Ankola coast', karwar: 'Karwar and the Kali estuary', honnavar: 'Honnavar and the Sharavathi', heritage: 'Forts and temples', inland: 'Western Ghats day trips' },
    overview: 'About this place', details: 'Visitor information', location: 'Location', hours: 'Opening hours', fees: 'Admission and costs', authority: 'Visitor information source', transport: 'How to get there', walk: 'Suggested visit', photos: 'Photo viewpoint', map: 'Find on Google Maps', related: 'More places to visit', faq: 'Frequently asked questions', read: 'Read the visitor guide', source: 'Read the tourism reference', photoSource: 'Photo source', language: 'ಕನ್ನಡ',
    timeQuestion: 'When should I arrive?', costQuestion: 'What costs should I plan for?', carQuestion: 'Where should I set my drop-off?', photoQuestion: 'Where should I take photos?', mapQuestion: 'How do I find the correct location?',
    mapAnswer: 'Use the map on this page and match the place name and locality before starting navigation.',
    return: 'Confirm your pickup and return route before moving on to your next stop.',
  },
  kn: {
    title: 'ಗೋಕರ್ಣದ ಸುತ್ತಲಿನ ಪ್ರವಾಸಿ ತಾಣಗಳು',
    description: 'ಗೋಕರ್ಣದಿಂದ ಕಡಲತೀರ, ದೇವಾಲಯ, ಕೋಟೆ, ಕಾಂಡ್ಲಾ ಕಾಡು ಅಥವಾ ಒಳನಾಡಿನ ದಿನಪ್ರವಾಸ ಆಯ್ದುಕೊಳ್ಳಿ. ಪ್ರತಿ ತಾಣಕ್ಕೂ ದಾರಿ ಮತ್ತು ಭೇಟಿ ಸಲಹೆಗಳಿವೆ.',
    groups: { aghanashini: 'ಅಘನಾಶಿನಿ ನದೀಮುಖ ಮತ್ತು ಕುಮಟಾ ಕರಾವಳಿ', coast: 'ಅಂಕೋಲಾ ಕರಾವಳಿ', karwar: 'ಕಾರವಾರ ಮತ್ತು ಕಾಳಿ ನದೀಮುಖ', honnavar: 'ಹೊನ್ನಾವರ ಮತ್ತು ಶರಾವತಿ', heritage: 'ಕೋಟೆಗಳು ಮತ್ತು ದೇವಾಲಯಗಳು', inland: 'ಪಶ್ಚಿಮ ಘಟ್ಟದ ದಿನಪ್ರವಾಸಗಳು' },
    overview: 'ತಾಣದ ಪರಿಚಯ', details: 'ಸಂದರ್ಶಕರ ಮಾಹಿತಿ', location: 'ಸ್ಥಳ', hours: 'ಭೇಟಿಯ ಸಮಯ', fees: 'ಪ್ರವೇಶ ಮತ್ತು ವೆಚ್ಚ', authority: 'ಪ್ರವಾಸಿ ಮಾಹಿತಿಯ ಮೂಲ', transport: 'ತಲುಪುವ ದಾರಿ', walk: 'ಭೇಟಿಯ ಕ್ರಮ', photos: 'ಚಿತ್ರ ತೆಗೆಯುವ ಸ್ಥಳ', map: 'ಗೂಗಲ್ ನಕ್ಷೆಯಲ್ಲಿ ಹುಡುಕಿ', related: 'ಇನ್ನಷ್ಟು ಪ್ರವಾಸಿ ತಾಣಗಳು', faq: 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು', read: 'ಭೇಟಿ ಮಾರ್ಗದರ್ಶಿ ಓದಿ', source: 'ಪ್ರವಾಸಿ ಮಾಹಿತಿಯ ಮೂಲ ನೋಡಿ', photoSource: 'ಚಿತ್ರದ ಮೂಲ', language: 'English',
    timeQuestion: 'ಯಾವಾಗ ತಲುಪಬೇಕು?', costQuestion: 'ಯಾವ ವೆಚ್ಚಗಳಿಗೆ ಸಿದ್ಧರಾಗಬೇಕು?', carQuestion: 'ವಾಹನದಿಂದ ಎಲ್ಲಿ ಇಳಿಯಬೇಕು?', photoQuestion: 'ಎಲ್ಲಿಂದ ಚಿತ್ರ ತೆಗೆಯಬೇಕು?', mapQuestion: 'ಸರಿಯಾದ ಸ್ಥಳವನ್ನು ಹೇಗೆ ಹುಡುಕುವುದು?',
    mapAnswer: 'ಈ ಪುಟದ ನಕ್ಷೆ ಬಳಸಿ. ಪ್ರಯಾಣ ಪ್ರಾರಂಭಿಸುವ ಮುನ್ನ ತಾಣದ ಹೆಸರು ಮತ್ತು ಊರನ್ನು ಹೋಲಿಸಿ ನೋಡಿ.',
    return: 'ಮುಂದಿನ ತಾಣಕ್ಕೆ ಹೊರಡುವ ಮುನ್ನ ವಾಹನ ಸೇರುವ ಸ್ಥಳ ಮತ್ತು ಮರಳುವ ದಾರಿಯನ್ನು ನಿಗದಿಪಡಿಸಿ.',
  },
};

const planning = {
  aghanashini: {
    en: ['Visit in daylight and ask about any restrictions at the approach.', 'Budget for road transport. Agree any ferry fare at the landing before boarding.'],
    kn: ['ಹಗಲಿನಲ್ಲಿ ಭೇಟಿ ನೀಡಿ. ಪ್ರವೇಶದ ದಾರಿಯಲ್ಲಿರುವ ನಿರ್ಬಂಧಗಳನ್ನು ವಿಚಾರಿಸಿ.', 'ರಸ್ತೆ ಪ್ರಯಾಣಕ್ಕೆ ಹಣ ಇಡಿ. ದೋಣಿ ಹತ್ತುವ ಮೊದಲು ತಂಗುದಾಣದಲ್ಲಿ ದರ ಕೇಳಿ.'],
  },
  coast: {
    en: ['Visit in daylight and read any safety signs before approaching the shore.', 'Budget for local transport. Check posted charges for any services you use.'],
    kn: ['ಹಗಲಿನಲ್ಲಿ ಭೇಟಿ ನೀಡಿ. ತೀರಕ್ಕೆ ಹತ್ತಿರ ಹೋಗುವ ಮುನ್ನ ಸುರಕ್ಷತಾ ಫಲಕಗಳನ್ನು ಓದಿ.', 'ಸ್ಥಳೀಯ ವಾಹನಕ್ಕೆ ಹಣ ಇಡಿ. ಬಳಸುವ ಸೌಲಭ್ಯಗಳ ದರವನ್ನು ಫಲಕದಲ್ಲಿ ನೋಡಿ.'],
  },
  karwar: {
    en: ['Start in daylight. Confirm opening or departure times before leaving Karwar if your visit involves a gate or boat.', 'Check the fare or admission charge for your chosen access before setting off.'],
    kn: ['ಹಗಲಿನಲ್ಲಿ ಹೊರಡಿ. ಪ್ರವೇಶದ್ವಾರ ಅಥವಾ ದೋಣಿ ಇರುವ ಭೇಟಿಗೆ ಕಾರವಾರದಿಂದ ಹೊರಡುವ ಮುನ್ನ ಸಮಯ ಕೇಳಿ.', 'ಹೊರಡುವ ಮೊದಲು ಆಯ್ದ ಪ್ರವೇಶದ ಶುಲ್ಕ ಅಥವಾ ವಾಹನದ ದರ ಕೇಳಿ.'],
  },
  honnavar: {
    en: ['Start in daylight and check gate or boat schedules before leaving Honnavar.', 'Set aside money for your road transfer and check the entrance or boat charge before departure.'],
    kn: ['ಹಗಲಿನಲ್ಲಿ ಆರಂಭಿಸಿ. ಹೊನ್ನಾವರದಿಂದ ಹೊರಡುವ ಮುನ್ನ ದ್ವಾರ ಅಥವಾ ದೋಣಿಯ ಸಮಯ ಕೇಳಿ.', 'ವಾಹನಕ್ಕೆ ಹಣ ಇಡಿ. ಪ್ರವೇಶದ ಶುಲ್ಕ ಅಥವಾ ದೋಣಿಯ ದರವನ್ನು ಮುಂಚಿತವಾಗಿ ಕೇಳಿ.'],
  },
  inland: {
    en: ['Leave enough daylight for the drive back. Ask about any seasonal trail or gate restrictions before departure.', 'Budget for a return vehicle and ask about any entry or parking charges at the visitor entrance.'],
    kn: ['ವಾಹನದಲ್ಲಿ ಮರಳಲು ಸಾಕಷ್ಟು ಹಗಲು ಉಳಿಸಿಕೊಳ್ಳಿ. ಹೊರಡುವ ಮುನ್ನ ಕಾಲುದಾರಿ ಅಥವಾ ದ್ವಾರದ ಋತುಮಾನದ ನಿರ್ಬಂಧಗಳನ್ನು ಕೇಳಿ.', 'ಮರಳುವ ವಾಹನಕ್ಕೆ ಹಣ ಇಡಿ. ಪ್ರವೇಶ ಅಥವಾ ವಾಹನ ನಿಲುಗಡೆ ಶುಲ್ಕವನ್ನು ಪ್ರವೇಶದಲ್ಲಿ ಕೇಳಿ.'],
  },
  heritage: {
    en: ['Check the visitor or darshan schedule before making the drive. Leave time for queues at active temples.', 'Ask at the entrance about charges for the parts of the site you plan to visit.'],
    kn: ['ವಾಹನದಲ್ಲಿ ಹೊರಡುವ ಮೊದಲು ಭೇಟಿ ಅಥವಾ ದರ್ಶನದ ಸಮಯ ಕೇಳಿ. ಪೂಜೆ ನಡೆಯುವ ದೇವಾಲಯಗಳಲ್ಲಿ ಸರದಿಗೆ ಸಮಯ ಇಡಿ.', 'ನೀವು ನೋಡಲಿರುವ ಭಾಗಗಳ ಶುಲ್ಕವನ್ನು ಪ್ರವೇಶದಲ್ಲೇ ಕೇಳಿ.'],
  },
};

export function visitPlanning(place: NearbyPlace, lang: Language) {
  return planning[place.group][lang];
}
