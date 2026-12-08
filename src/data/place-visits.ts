const resortSource = 'https://www.google.com/travel/hotels/entity/ChkI2oDVkZvwxYBWGg0vZy8xMWx3MHM0cXBmEAE';
const cafeSource = 'https://www.google.com/travel/hotels/entity/ChoI6vit7LLVkpjsARoNL2cvMTFkZHg3Y2dsaxAB?gsas=1';

export const reviewDate = '2026-12-08';
export const reviewSource = { resort: resortSource, cafe: cafeSource };

interface PlaceVisit {
  name: string;
  area: string;
  arrival: string;
  hours?: string;
  management?: { name: string; url: string };
  review?: { score: number; count: number; url: string };
}

export const placeVisits: Record<string, PlaceVisit> = {
  'kudle-beach-from-main-beach': {
    name: 'Gokarna Kudle Beach', area: 'Kudle Beach Road, Gokarna',
    arrival: 'Ask for the Kudle Beach Road drop-off and allow for the downhill walk. Arrange your return pickup before sunset.',
    review: { score: 4.4, count: 751, url: resortSource },
  },
  'om-beach-from-main-beach': {
    name: 'Om Beach', area: 'Gokarna',
    arrival: 'Use the Om Beach road approach and descend to the bay from the signed entrance.',
    review: { score: 4.5, count: 7655, url: resortSource },
  },
  'half-moon-beach': {
    name: 'Half Moon Beach', area: 'Gokarna',
    arrival: 'Start at Om Beach and use the headland route when open, or arrange a return boat in suitable sea conditions.',
    review: { score: 4.6, count: 808, url: cafeSource },
  },
  'paradise-beach': {
    name: 'Paradise Beach', area: 'Gokarna',
    arrival: 'Agree a boarding and pickup point if going by boat. On foot, check the trail from Half Moon before committing to the last leg.',
    review: { score: 4.6, count: 2787, url: cafeSource },
  },
  'mahabaleshwar-temple': {
    name: 'Shri Mahabaleshwara Temple', area: 'Car Street, Gokarna',
    arrival: 'Approach on foot through Car Street from the town or the Main Beach entrance. Follow the darshan queue at the temple.',
    hours: 'Darshan 06:00–12:30 and 17:00–20:00',
    management: { name: 'Shree Ramachandrapura Matha, as listed by the temple', url: 'https://www.srigokarna.org/en/shivaratri-special-offerings/' },
    review: { score: 4.6, count: 25123, url: resortSource },
  },
  'maha-ganapati-temple': {
    name: 'Shri Maha Ganapati Dev Temple', area: 'Car Street, Gokarna',
    arrival: 'Walk along Car Street to the Ganapati shrine near Mahabaleshwara Temple and follow the shrine’s own entrance queue.',
  },
  'koti-tirtha': {
    name: 'Koti Teertha', area: 'Gokarna',
    arrival: 'Walk from the temple quarter to the tank and view it from the surrounding streets. Leave room for rituals on the steps.',
    review: { score: 4.5, count: 278, url: resortSource },
  },
};
