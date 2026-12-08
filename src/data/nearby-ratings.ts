import records from './nearby-ratings.json';
import { placeMap, type Language, type NearbyPlace } from './nearby';

interface NearbyRating {
  cid: string;
  score: number;
  count: number;
  source: string;
  publisher: string;
}

const nearbyRatings: Partial<Record<string, NearbyRating>> = records;
export const nearbyRatingsConsulted = '2026-12-08';

const mapQueries: Partial<Record<string, [name: string, locality: string]>> = {
  'aghanashini-estuary': ['Aghanashini Estuary Ramsar Wetland', 'Aghanashini, Kumta'],
  'tadri-port': ['Tadadi Fishing Harbour', 'Tadadi Port, Kelaginstala'],
  'nadhibag-beach': ['Nadhibag Beach', 'Nadibag, Ankola'],
  'sharavati-backwaters': ['Sharavathi Backwaters', 'Honnavar'],
  'dandeli-wildlife-sanctuary': ['Dandeli Wildlife Sanctuary', 'Dandeli, Karnataka'],
  'devbagh-beach': ['Devbagh Beach', 'Chitakul, Karwar'],
  'sadashivgad-fort': ['Sadashivgad Fort', 'Sadashivgad, Karwar'],
};

export function nearbyMapListing(place: NearbyPlace, lang: Language) {
  const rating = nearbyRatings[place.slug];
  if (rating) {
    const params = new URLSearchParams({ cid: rating.cid, hl: lang });
    return { url: `https://www.google.com/maps?${params}`, rating };
  }
  const [name, locality] = mapQueries[place.slug] ?? [place.en.mapName ?? place.en.name, place.en.area];
  return { url: placeMap(name, locality, lang), rating };
}
