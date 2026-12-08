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
  'kasarkod-eco-beach': ['Eco Beach entrance', 'Kasarkod, Honnavar'],
  'sharavathi-mangrove-boardwalk': ['Sharavathi Kandla Mangrove Boardwalk', 'Honnavar'],
  'ins-chapal-museum': ['INS Chapal (K94) Warship & Aircraft Museum', 'Karwar waterfront'],
  'sonda-vadiraja-mutt': ['Sode Shri Vadiraja Matha', 'Sonda, Sirsi'],
  'murudeshwar-temple': ['Shri Murudeshwara Shiva Temple', 'Murudeshwar, Bhatkal'],
  'dandeli-crocodile-park': ['Crocodile Park', 'Dandeli, Karnataka'],
  'magod-falls': ['Magod Waterfalls Viewpoint', 'Magod, Yellapur'],
  'sathodi-falls': ['Sathodi Falls', 'Dehalli, Kattige, Yellapur'],
  'unchalli-falls': ['Unchalli Waterfalls', 'Heggarne, Siddapur'],
  'oyster-rock-lighthouse': ['Oyster Rocks Lighthouse', 'Devad Gudda, Karwar'],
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
  const listing = rating && `https://www.google.com/maps?${new URLSearchParams({ cid: rating.cid, hl: lang })}`;
  const [name, locality] = mapQueries[place.slug] ?? [place.en.mapName ?? place.en.name, place.en.area];
  return { url: placeMap(name, locality, lang), rating, listing };
}
