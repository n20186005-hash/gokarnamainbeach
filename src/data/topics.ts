// Data-driven registry of English topic pages for gokarnamainbeach.com.
// 42 independent pages, grouped A–F following the 2026-10-30 SEO plan.
// Content rules: no fabricated prices/opening times; variable facts are hedged
// and dated; Google Maps rating is a third-party snapshot, not AggregateRating.

export type TopicGroup = 'arrival' | 'food' | 'beaches' | 'culture' | 'itineraries' | 'stays';

export interface TopicSection {
  heading: string;
  body?: string[];
  bullets?: string[];
  callout?: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface Topic {
  slug: string;
  group: TopicGroup;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  intro: string[];
  updated: string;
  sections: TopicSection[];
  faqs: TopicFaq[];
  related: string[];
}

export const GROUP_LABELS: Record<TopicGroup, string> = {
  arrival: 'Getting to & around',
  food: 'Food & cafés',
  beaches: 'Other beaches',
  culture: 'Temples & culture',
  itineraries: 'Itineraries',
  stays: 'Where to stay',
};

export const TOPICS: Record<string, Topic> = {
  // ───────────────────────── A. Arrival, access & decisions (12) ─────────────────────────
  'opening-hours-and-closures': {
    slug: 'opening-hours-and-closures',
    group: 'arrival',
    title: 'Gokarna Main Beach opening hours & temporary closures',
    metaTitle: 'Gokarna Main Beach Timings & Closures | Open Now?',
    metaDescription:
      'What the listed hours mean, the difference between map hours and actual beach access, and how weather, sea state and local notices affect whether the shore is usable.',
    h1: 'Gokarna Main Beach: hours, access and closures',
    lead: 'The beach is an open public shore, not a gated attraction with fixed staffed hours. Knowing what “open” means here helps you avoid a wasted trip.',
    intro: [
      'Google Maps listed Gokarna Main Beach as open daily 07:00–19:00 when checked on 22 October 2026. That is a third-party listing, not an official gate time, and it does not control whether the water or the sand is safely usable on a given day.',
      'For a public beach, the useful questions are not “what time does it open” but “can I reach the shore, and can I safely be there” — which depend on access paths, weather, sea state and any local notice.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Map hours vs. actual access',
        body: [
          'The 07:00–19:00 figure reflects how the place is catalogued on a mapping service. The shore itself is a continuous public coastline; people walk the sand outside those times, especially for sunrise.',
          'Treat the listed window as a planning hint, not a rule. Confirm locally, because access can shift with tides, festival crowds and temporary restrictions.',
        ],
      },
      {
        heading: 'When the beach may be restricted',
        body: [
          'A beach can be “open” to walk on yet unsafe to enter the water. Karnataka Tourism warns of strong currents at Main Beach, so lifeguard guidance and warning flags (when present) matter more than a clock.',
        ],
        bullets: [
          'Heavy monsoon surf (June–September) makes entering the sea unsafe even on a calm-looking day.',
          'Festival periods can crowd the old-town lanes that lead to the beach; allow extra time.',
          'Local notices or temple-event arrangements can affect specific stretches; follow on-site signage.',
        ],
        callout:
          '“Open now” is not the same as “safe to swim”. If you only need a walk and a sunset, most of the year the shore is fine; if you want to enter the water, check sea state and any lifeguard advice first.',
      },
      {
        heading: 'How to check before you go',
        body: [
          'Because conditions change daily, the most reliable check is the current weather and tide on the day, plus any lifeguard or local guidance at the beach. This guide shows a weather and a tide estimate on the main guide page to help you judge a window.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What are the usual Gokarna Main Beach timings?',
        a: 'Google Maps showed 07:00–19:00 daily when checked on 22 October 2026. It is a third-party listing, not guaranteed access; follow local notices and weather restrictions.',
      },
      {
        q: 'Is Gokarna Main Beach open now?',
        a: 'The shore is a public coastline and is generally walkable in daylight. Whether it is safe to enter the water depends on the day’s sea state and any lifeguard or local guidance — “open” and “safe to swim” are different things.',
      },
      {
        q: 'Why might the beach be closed?',
        a: 'There is no fixed gate, but access can be affected by strong monsoon surf, festival crowding in the approach lanes, or a local notice. Check the day’s weather, tide and on-site signs before relying on a plan.',
      },
    ],
    related: ['location-and-entrances', 'swimming-and-sea-safety', 'best-time-to-visit', 'monsoon-beach-guide'],
  },

  'location-and-entrances': {
    slug: 'location-and-entrances',
    group: 'arrival',
    title: 'Gokarna Main Beach location & entrances',
    metaTitle: 'Where Is Gokarna Main Beach? Entrances via Belehittal Road',
    metaDescription:
      'The exact location of Gokarna Main Beach, how the Belehittal Road and temple-area entrances work, the Plus Code, and what to tell a driver.',
    h1: 'Where Gokarna Main Beach is — and how to enter',
    lead: 'The beach sits at the western edge of Gokarna town, reached on foot through the old town rather than by driving to the sand.',
    intro: [
      'Gokarna Main Beach is the town-facing public beach in Gokarna, Uttara Kannada district, Karnataka. The commonly listed address is 15, Belehittal Rd, Dandebagh, Gokarna 581326, and the Plus Code is G8V7+FF Gokarna, Karnataka.',
      'Unlike purpose-built resort beaches, the final approach runs through the town’s streets and the temple zone, so “the entrance” is really a walk from Belehittal Road and the Mahabaleshwar Temple area.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'The main walking approach',
        body: [
          'Most visitors reach the sand on foot from Belehittal Road and the temple precinct. The walk is short but passes through narrow, sometimes crowded lanes, especially in peak season and during festivals.',
          'Tell a taxi or auto driver “Belehittal Road / Main Beach” and expect the last part to be on foot. Forcing a larger vehicle all the way to the water is rarely worth it given the lanes.',
        ],
      },
      {
        heading: 'Temple-area entry',
        body: [
          'Because the beach is tied to local pilgrimage life, one common route is via the Mahabaleshwar Temple side, where some devotees bathe before darshan. Keep a respectful distance from rituals and photography of people at prayer.',
        ],
      },
      {
        heading: 'What to hand a driver',
        body: [
          'Share the full address (Belehittal Road, Gokarna 581326) and the maps link rather than only the beach name — “Gokarna Beach” can be ambiguous with the other bays. The map on the main guide page shows the exact pin.',
        ],
        callout:
          'There is no single gated “Main Beach gate”. Plan for a short walk from the town; the entrances are the pedestrian routes through Belehittal Road and the temple area.',
      },
    ],
    faqs: [
      {
        q: 'What is the exact location of Gokarna Main Beach?',
        a: 'It is the town-facing public beach at the western edge of Gokarna town, Uttara Kannada, Karnataka 581326, reached via Belehittal Road. Plus Code: G8V7+FF Gokarna, Karnataka.',
      },
      {
        q: 'Can I drive directly to the beach?',
        a: 'The final approach is through old-town and temple lanes that are narrow and often crowded. Most visitors walk the last stretch from Belehittal Road; parking is best done nearby and approached on foot.',
      },
      {
        q: 'Which entrance should I use?',
        a: 'The Belehittal Road / temple-area pedestrian route is the standard one. If you are combining the visit with the Mahabaleshwar Temple, the temple-side path is natural — just respect any religious activity.',
      },
    ],
    related: ['opening-hours-and-closures', 'parking-near-main-beach', 'from-gokarna-bus-stand', 'facilities-fees-and-restrooms'],
  },

  'parking-near-main-beach': {
    slug: 'parking-near-main-beach',
    group: 'arrival',
    title: 'Parking near Gokarna Main Beach',
    metaTitle: 'Gokarna Main Beach Parking: Cars & Motorbikes',
    metaDescription:
      'Where to park for Main Beach, why the last stretch is best on foot, and what to expect for cars and two-wheelers near the old town.',
    h1: 'Parking near Gokarna Main Beach',
    lead: 'There is no large beachfront car park at the sand. The practical move is to park in or near the town and walk the final lane.',
    intro: [
      'Gokarna Main Beach is reached through the old town and temple area, where streets are narrow and pedestrian-heavy. A verified, named public parking lot with fixed pricing was not confirmed in the sources checked, so plan for informal or town-side parking and confirm locally.',
      'The reliable pattern is: arrive by auto/taxi or park a vehicle in the town area, then walk the last few minutes to the shore.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Cars vs. two-wheelers',
        body: [
          'Two-wheelers are easier to tuck into smaller town-side spots. A car is harder to place close to the beach because of the lanes and festival crowds; a short walk from a town parking spot is usually simpler than circling.',
        ],
      },
      {
        heading: 'What to confirm on site',
        body: [
          'Because parking here is not a formal, centrally booked facility, check the current spot, any charge and whether it is attended before leaving valuables.',
        ],
        bullets: [
          'Ask the auto/taxi driver or a local shop about the nearest place to leave a vehicle.',
          'Keep small cash for informal parking where cards are not accepted.',
          'Avoid blocking the narrow lanes and the emergency approach to the beach.',
        ],
        callout:
          'No official “Main Beach parking” rate was verified. Treat any charge as local and variable; confirm before you leave the vehicle.',
      },
    ],
    faqs: [
      {
        q: 'Is there parking at Gokarna Main Beach?',
        a: 'There is no large formal beachfront car park at the sand. Park in or near the town and walk the final lane; a verified public lot with fixed pricing was not confirmed, so ask locally.',
      },
      {
        q: 'Can I park a car close to the beach?',
        a: 'The old-town and temple lanes are narrow and often crowded, so a car is best left town-side with a short walk to the shore. Two-wheelers are easier to place nearer.',
      },
      {
        q: 'How much does parking cost?',
        a: 'A current official parking tariff was not verified. Charges, if any, are local and variable — confirm the spot and price before leaving the vehicle.',
      },
    ],
    related: ['location-and-entrances', 'facilities-fees-and-restrooms', 'low-walking-accessibility'],
  },

  'facilities-fees-and-restrooms': {
    slug: 'facilities-fees-and-restrooms',
    group: 'arrival',
    title: 'Entry fees, toilets & facilities at Gokarna Main Beach',
    metaTitle: 'Gokarna Main Beach: Entry Fee, Toilets & Facilities',
    metaDescription:
      'Whether there is an entry fee, the state of public toilets and changing facilities, and what to carry because services are not guaranteed.',
    h1: 'Fees and facilities at Gokarna Main Beach',
    lead: 'Main Beach is a public shore, not a ticketed resort. Expect basic, variable facilities rather than hotel-grade services.',
    intro: [
      'A current official entry-fee schedule was not found in the district source checked. Access is generally open public space; any restrictions or local charge should be confirmed on site.',
      'Public toilets and changing facilities could not be verified as reliably operating from the checked source. Plan as if you need to arrange these yourself.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Entry fee',
        body: [
          'No official entry-fee list was verified. Confirm any access restrictions and charges locally; parking, transport and private activities may cost separately.',
        ],
      },
      {
        heading: 'Toilets & changing',
        body: [
          'Do not assume a maintained public toilet or changing room at the sand. Ask locally about the nearest functioning option and any charge, and carry your own essentials.',
        ],
        bullets: [
          'Bring tissues, sanitiser and a small towel.',
          'Keep footwear handy for broken glass or trash in the sand.',
          'Use cafés or your stay for proper changing rather than relying on the beach.',
        ],
      },
      {
        heading: 'Other practical services',
        body: [
          'The town has small eateries, drinking-water spots, basic pharmacies and ATMs, but do not assume every shop takes cards. For electricity-vehicle charging, check a live map before relying on a station near Gokarna.',
        ],
        callout:
          'Facility operation, fees and accessibility were not established in the checked sources. Verify on the day; do not plan a visit around services that may not be present.',
      },
    ],
    faqs: [
      {
        q: 'Is there an entry fee for Gokarna Main Beach?',
        a: 'A current official entry-fee schedule was not found in the checked district source. Confirm any access restriction and charge locally; parking, transport and activities may cost separately.',
      },
      {
        q: 'Are toilets and changing rooms available?',
        a: 'Current operation of public toilets and changing facilities could not be verified. Ask locally before relying on them and carry your own essentials.',
      },
      {
        q: 'What should I bring because facilities are uncertain?',
        a: 'Water, sun protection, tissues/sanitiser, a small towel and footwear for the sand. Use your stay or a café for changing rather than expecting beach infrastructure.',
      },
    ],
    related: ['parking-near-main-beach', 'location-and-entrances', 'low-walking-accessibility'],
  },

  'from-gokarna-bus-stand': {
    slug: 'from-gokarna-bus-stand',
    group: 'arrival',
    title: 'From Gokarna bus stand to Main Beach',
    metaTitle: 'Gokarna Bus Stand to Main Beach: Distance & Route',
    metaDescription:
      'How to get from the Gokarna KSRTC / private bus stand to Main Beach, the last-mile walk, and why an auto is the usual link.',
    h1: 'Gokarna bus stand → Main Beach',
    lead: 'The bus stand is in town; Main Beach is a short hop away, but the final part is a walk through the old town.',
    intro: [
      'Buses from Bengaluru, Mangalore, Hubballi or Goa typically set down at the Gokarna bus stand in town. From there the beach is close, but the last stretch runs through narrow lanes best covered on foot or by a short auto.',
      'Kumta (about 32 km) and Ankola are the nearby interchange towns often mentioned for bus connections; a service there still needs an onward leg to Gokarna.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'The usual last mile',
        body: [
          'From the bus stand, an auto or taxi to Belehittal Road is the common step, followed by a short walk to the sand. Walking the whole way is possible and pleasant if you are light on luggage.',
        ],
      },
      {
        heading: 'What to confirm',
        body: [
          'Check the operator’s current timetable and the actual destination (Gokarna town vs. a nearby interchange), then arrange the onward auto or taxi.',
        ],
        bullets: [
          'Agree the auto fare before starting.',
          'Keep small cash for the last-mile ride.',
          'Allow extra time if you arrive during a festival.',
        ],
        callout:
          'Distances such as Kumta 32 km / Karwar 60 km are regional road references from the district source, not measured distances to a beach entrance. Plan the final walk separately.',
      },
    ],
    faqs: [
      {
        q: 'How far is Gokarna bus stand from Main Beach?',
        a: 'The stand is in town and the beach is close, but the final approach is through old-town lanes. An auto to Belehittal Road plus a short walk is the usual pattern.',
      },
      {
        q: 'Should I walk or take an auto from the bus stand?',
        a: 'An auto to the Belehittal Road side is easiest with luggage; walking is fine if you are light. The last stretch to the sand is pedestrian.',
      },
      {
        q: 'Which bus route gets me closest?',
        a: 'Services from Bengaluru, Mangalore, Hubballi or Goa reach Gokarna town; Kumta and Ankola are common interchanges. Confirm the destination and onward transport with the operator.',
      },
    ],
    related: ['from-gokarna-road-railway-station', 'location-and-entrances', 'getting-there'],
  },

  'from-gokarna-road-railway-station': {
    slug: 'from-gokarna-road-railway-station',
    group: 'arrival',
    title: 'From Gokarna Road railway station to Main Beach',
    metaTitle: 'Gokarna Road Station to Main Beach: Last-Mile Guide',
    metaDescription:
      'Why Gokarna Road station is not in town, the road distance, and how to finish the trip by bus, auto or taxi.',
    h1: 'Gokarna Road station → Main Beach',
    lead: '“Gokarna Road” is a railway station some distance from the town; budget a clear last-mile transfer.',
    intro: [
      'The district guide treats Kumta as a primary rail approach, and Gokarna Road and Ankola are alternative stations to check against your timetable. None of them is at the beach — each needs an onward road leg.',
      'Because the stations sit away from the coastline, the train gets you to the region; the bus, auto or taxi gets you to the sand.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Station to town',
        body: [
          'From Gokarna Road station, reach Gokarna town by bus, auto or taxi, then continue to Belehittal Road and the short walk to the beach. Confirm the connection for your arrival time, as off-peak wait times vary.',
        ],
      },
      {
        heading: 'Planning the transfer',
        body: [
          'Check Gokarna Road, Kumta and Ankola against your actual train and pick the one with a workable onward link. Pre-booking a taxi from the station can save waiting.',
        ],
        bullets: [
          'Match the station to your train’s real stop, not just the name “Gokarna”.',
          'Agree the taxi/auto fare before starting.',
          'Carry small cash for the final hop.',
        ],
        callout:
          'Rail approaches are regional; the last miles to the beach are by road and then on foot. Don’t assume the station is walkable to the sand.',
      },
    ],
    faqs: [
      {
        q: 'Which railway station is best for Gokarna Main Beach?',
        a: 'The district guide points to Kumta as a rail approach; Gokarna Road and Ankola are also options to check. None is at the beach — each needs an onward bus, auto or taxi.',
      },
      {
        q: 'How do I get from Gokarna Road station to the beach?',
        a: 'Take a bus, auto or taxi to Gokarna town, then continue to Belehittal Road and walk the last stretch to the sand. Confirm the connection for your arrival time.',
      },
      {
        q: 'Is the station walkable to Main Beach?',
        a: 'No. The stations are regional and away from the coastline; plan a road transfer plus a short pedestrian final approach.',
      },
    ],
    related: ['nearest-airports', 'from-goa', 'from-gokarna-bus-stand'],
  },

  'from-goa': {
    slug: 'from-goa',
    group: 'arrival',
    title: 'Goa to Gokarna Main Beach',
    metaTitle: 'Goa to Gokarna Main Beach: Road, Train & Bus',
    metaDescription:
      'Comparing the Goa road route to Gokarna, the airports involved, and how to handle the final transfer to the beach.',
    h1: 'Goa → Gokarna Main Beach',
    lead: 'Goa is a common starting point because of its airports and the coastal highway, but the last leg still needs local transport.',
    intro: [
      'Uttara Kannada district lists Goa as a major air link to the Gokarna area. Goa’s Dabolim and Manohar airports are separate airports, so confirm which one your flight uses before planning the onward route.',
      'From the Goa side, the trip continues down the coastal corridor (NH 66 region) into Karnataka and then to Gokarna town, followed by the short walk to the beach.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'By road / bus',
        body: [
          'Buses and taxis connect the Goa side to Gokarna or the nearby interchange towns. A direct service to Gokarna town is simplest; otherwise plan a connection via Kumta or Ankola.',
        ],
      },
      {
        heading: 'By air then road',
        body: [
          'Fly into a Goa airport, then take a pre-booked taxi, a bus connection or a train onward to the Gokarna area. Check the actual airport and the road distance before booking.',
        ],
        bullets: [
          'Confirm Dabolim vs. Manohar — they are different airports.',
          'Pre-book the taxi if arriving late.',
          'Keep the Belehittal Road address for the driver’s final leg.',
        ],
        callout:
          'Goa and Mangalore are both cited as major air links; pick the one that fits your itinerary and verify the onward road or rail link before you commit.',
      },
    ],
    faqs: [
      {
        q: 'How do I travel from Goa to Gokarna Main Beach?',
        a: 'Use Goa’s Dabolim or Manohar airport (confirm which) then a taxi, bus or train onward to the Gokarna area, and finish with the short walk from Belehittal Road to the sand.',
      },
      {
        q: 'Which Goa airport is closer?',
        a: 'Both Dabolim and Manohar serve the region; they are separate airports. Check your ticket’s airport and the onward route rather than assuming one is “the” Gokarna airport.',
      },
      {
        q: 'Is there a direct bus from Goa to Gokarna?',
        a: 'Bus connections exist toward Gokarna or nearby interchanges like Kumta and Ankola. Confirm the operator’s current timetable and destination before travelling.',
      },
    ],
    related: ['nearest-airports', 'from-gokarna-road-railway-station', 'best-time-to-visit'],
  },

  'nearest-airports': {
    slug: 'nearest-airports',
    group: 'arrival',
    title: 'Nearest airports to Gokarna Main Beach',
    metaTitle: 'Gokarna Beach Nearest Airport: Goa vs Mangalore',
    metaDescription:
      'Which airports serve Gokarna, how Goa and Mangalore compare, and how to finish the trip by road or rail.',
    h1: 'Nearest airports to Gokarna Main Beach',
    lead: 'Gokarna has no major airport of its own; the district points to Goa and Mangalore as the main air links.',
    intro: [
      'The Uttara Kannada district source identifies Goa and Mangalore as the major air links for the Gokarna area. From either, you still connect by road (and optionally rail) to Gokarna town, then walk to the beach.',
      'Goa’s Dabolim and Manohar airports are separate; Mangalore is a longer but viable alternative depending on your route.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Goa airports',
        body: [
          'Goa is the most common entry for many travellers. Confirm whether you land at Dabolim or Manohar, then take a taxi, bus or train onward toward Gokarna.',
        ],
      },
      {
        heading: 'Mangalore',
        body: [
          'Mangalore is the other major air link cited. It can work well if your wider route already passes the Karnataka coast, with a road or rail leg to Gokarna.',
        ],
      },
      {
        heading: 'Airport to beach',
        body: [
          'Whichever airport you choose, plan the surface transfer explicitly: a pre-booked taxi, a bus connection, or a train to a station like Kumta/Gokarna Road/Ankola, then the final road-and-walk leg.',
        ],
        bullets: [
          'Check the actual airport name on your ticket.',
          'Pre-book the onward taxi for late arrivals.',
          'Keep the Belehittal Road address for the driver.',
        ],
        callout:
          'Airport choice is about your overall route, not a single “closest” option. Both Goa and Mangalore are cited as major links; verify the onward connection before booking.',
      },
    ],
    faqs: [
      {
        q: 'What is the nearest airport to Gokarna Main Beach?',
        a: 'Gokarna has no major airport of its own. The district source cites Goa and Mangalore as the main air links; from either, connect by road or rail to Gokarna town, then walk to the beach.',
      },
      {
        q: 'Goa or Mangalore — which should I fly into?',
        a: 'It depends on your wider route. Goa is common for many travellers (Dabolim and Manohar are separate airports); Mangalore suits a Karnataka-coast itinerary. Verify the onward transfer either way.',
      },
      {
        q: 'How long from the airport to the beach?',
        a: 'Times vary by airport, traffic and the connection you choose. Plan the surface leg (taxi/bus/train) plus the final walk from Belehittal Road rather than a single fixed number.',
      },
    ],
    related: ['from-goa', 'from-gokarna-road-railway-station', 'from-gokarna-bus-stand'],
  },

  'best-time-to-visit': {
    slug: 'best-time-to-visit',
    group: 'arrival',
    title: 'Best time to visit Gokarna Main Beach',
    metaTitle: 'Best Time to Visit Gokarna Main Beach (Season Guide)',
    metaDescription:
      'The October–March window, why the monsoon is risky for the sea, and how to time a visit around weather, tides and crowds.',
    h1: 'Best time to visit Gokarna Main Beach',
    lead: 'October to March is generally the comfortable, lower-rain window; the monsoon is best avoided for the water.',
    intro: [
      'Gokarna’s coast is most pleasant from October to March, with less rain and comfortable outdoor weather. November–February mornings and evenings are especially good for walks and the sunset.',
      'The June–September monsoon brings heavy rain and strong surf, so entering the sea is unsafe and beach time is better spent on the town, temples and green scenery.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'The comfortable season',
        body: [
          'Plan the core beach visit for October–March. Mornings and the pre-sunset window are cooler and less crowded than midday.',
        ],
        bullets: [
          'Oct–Mar: less rain, good for sand and sunset.',
          'Nov–Feb: best for early walks and photography light.',
          'Mar–May: hot; start early and find shade at midday.',
        ],
      },
      {
        heading: 'Monsoon trade-offs',
        body: [
          'The green landscape is lovely, but surf is rough and swimming is unsafe. If you visit in monsoon, lean into the town, temples and food rather than the sea.',
        ],
      },
      {
        heading: 'Timing within a day',
        body: [
          'Use the weather and tide estimates on the main guide to pick a comfortable window; avoid the water on rough-sea days regardless of the calendar.',
        ],
        callout:
          'There is no single “perfect” day. A flexible plan that respects weather, tide and crowds beats fixing a date and hoping.',
      },
    ],
    faqs: [
      {
        q: 'When is the best time to visit Gokarna Main Beach?',
        a: 'October to March usually brings less rain and comfortable weather. November–February are especially pleasant for morning and evening walks; March–May is hot, so start early.',
      },
      {
        q: 'Is Gokarna good in monsoon?',
        a: 'The scenery is green but the sea is rough and unsafe for swimming. Visit in monsoon for the town, temples and food rather than the water.',
      },
      {
        q: 'What time of day is best at the beach?',
        a: 'Mornings and the hour before sunset are coolest and least crowded. Check the day’s weather and tide to choose a comfortable window.',
      },
    ],
    related: ['monsoon-beach-guide', 'swimming-and-sea-safety', 'opening-hours-and-closures'],
  },

  'monsoon-beach-guide': {
    slug: 'monsoon-beach-guide',
    group: 'arrival',
    title: 'Gokarna Main Beach in the monsoon',
    metaTitle: 'Gokarna Beach in Monsoon: Risks & Alternatives',
    metaDescription:
      'Why the monsoon limits sea entry, what the rough surf means for safety, and what to do instead when the water is off-limits.',
    h1: 'Gokarna Main Beach during the monsoon',
    lead: 'The monsoon (roughly June–September) is beautiful but changes the beach from a swim spot to a town-and-temple experience.',
    intro: [
      'In the monsoon, Gokarna’s sea gets rough and swimming is unsafe. Karnataka Tourism warns of strong currents at Main Beach, so the water should be off the plan during this season.',
      'The upside is green scenery, cooler air and fewer crowds for the town, temples and food — a different but valid way to experience Gokarna.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Sea state',
        body: [
          'Expect strong waves and slippery approaches. Do not enter the water against guidance; rip-currents can be invisible from the shore.',
        ],
        bullets: [
          'No swimming during rough-sea days.',
          'Watch children near the water’s edge at all times.',
          'Avoid cliff/path walks in heavy rain.',
        ],
      },
      {
        heading: 'What to do instead',
        body: [
          'Shift the plan to the Mahabaleshwar Temple, the old-town lanes, coastal food and indoor or covered experiences. A rainy-day plan covers this in more detail.',
        ],
        callout:
          'Treat the monsoon as a “no-sea” season. The beach is still walkable in calm spells, but judge safety by the day’s conditions, not the calendar.',
      },
    ],
    faqs: [
      {
        q: 'Can you swim at Gokarna Main Beach in monsoon?',
        a: 'No — the sea is rough and Karnataka Tourism warns of strong currents. Keep swimming off the plan and judge safety by the day’s conditions.',
      },
      {
        q: 'Is the monsoon a bad time to visit Gokarna?',
        a: 'For the sea, yes; for the town, temples and food, it is fine and less crowded. Plan a land-based visit and enjoy the green scenery.',
      },
      {
        q: 'What can I do at the beach in the monsoon?',
        a: 'Short walks on calmer spells are possible, but prioritise the temple, old-town lanes and coastal food. See the rainy-day guide for a fuller alternative plan.',
      },
    ],
    related: ['best-time-to-visit', 'swimming-and-sea-safety', 'rainy-day-gokarna'],
  },

  'swimming-and-sea-safety': {
    slug: 'swimming-and-sea-safety',
    group: 'arrival',
    title: 'Swimming & sea safety at Gokarna Main Beach',
    metaTitle: 'Is Gokarna Main Beach Safe to Swim? Sea Safety',
    metaDescription:
      'Karnataka Tourism’s strong-current warning, why calm water is not always safe, and practical rules for being near the sea.',
    h1: 'Swimming and sea safety at Gokarna Main Beach',
    lead: 'Main Beach is not a sheltered, lifeguarded swimming pool. Local warnings about strong currents are the key safety fact.',
    intro: [
      'Karnataka Tourism warns of strong currents at Main Beach. This guide cannot confirm safe water entry; follow local restrictions, warning flags and any lifeguard instructions.',
      'Coastal currents like rip currents can be invisible from the shore. Calm-looking water or a weather/tide estimate does not establish swimming safety — if in doubt, stay ashore.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'The core rule',
        body: [
          'Follow local notices, flags and lifeguard guidance. This site and its model estimates are planning aids, not a safety guarantee for entering the water.',
        ],
      },
      {
        heading: 'Practical habits',
        body: [
          'A few habits reduce risk when you are near the sea, even if you only plan to get your feet wet.',
        ],
        bullets: [
          'Enter the water only where lifeguards are present and signal it is fine.',
          'Never leave children alone at the water’s edge.',
          'Carry water, a hat and sun protection; watch for broken glass in the sand.',
          'Give space to religious bathing and fishing activity; don’t walk through boats or nets.',
        ],
        callout:
          '“Beautiful water is not always safe water.” If the sea looks uncertain, enjoy the shore and the sunset instead of going in.',
      },
    ],
    faqs: [
      {
        q: 'Is it safe to swim at Gokarna Main Beach?',
        a: 'Karnataka Tourism warns of strong currents there. This guide cannot confirm safe entry; follow local notices, flags and lifeguard instructions, and if in doubt stay ashore.',
      },
      {
        q: 'Why is calm water not always safe?',
        a: 'Rip currents and other coastal currents can be invisible from the shore. Weather or tide models do not establish swimming safety; local guidance does.',
      },
      {
        q: 'Can children go in the water?',
        a: 'Only where lifeguards are present and indicate it is safe, and never unsupervised at the edge. On rough-sea or monsoon days, keep them well away from the water.',
      },
    ],
    related: ['opening-hours-and-closures', 'monsoon-beach-guide', 'best-time-to-visit'],
  },

  'low-walking-accessibility': {
    slug: 'low-walking-accessibility',
    group: 'arrival',
    title: 'Low-walking & accessible visit to Gokarna Main Beach',
    metaTitle: 'Gokarna Main Beach for Seniors & Limited Mobility',
    metaDescription:
      'How to reduce the walk to Main Beach, what the sandy surface means for wheelchairs and walkers, and a gentle plan for slower travellers.',
    h1: 'A low-walking visit to Gokarna Main Beach',
    lead: 'The beach is reachable with less walking, but sand is the main obstacle for wheelchairs and walkers.',
    intro: [
      'You can cut the walk by taking an auto or taxi to the Belehittal Road side and covering only the final short stretch on foot. That helps seniors, families with small children and anyone with limited mobility.',
      'The catch is the sand itself: soft, uneven surfaces are hard for wheelchairs, walkers and prams, and accessibility was not formally verified in the checked sources.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Reducing the walk',
        body: [
          'Use a taxi or auto to Belehittal Road, then a short, flat-ish walk to the sand. Avoid long sand traverses; pick a nearby shaded spot to sit.',
        ],
      },
      {
        heading: 'Mobility aids',
        body: [
          'Wheelchair and walker users should plan with a helper; sand is difficult to move on. Confirm the entrance surface condition locally, as it varies with season and sand build-up.',
        ],
        bullets: [
          'Travel with a companion who can assist on sand.',
          'Keep the visit to a short, seated session rather than a long walk.',
          'Use the town’s cafés and shade for rest stops.',
        ],
        callout:
          'Formal accessibility (ramps, accessible toilets) was not verified. Plan conservatively and confirm on site; do not assume step-free access to the sand.',
      },
    ],
    faqs: [
      {
        q: 'Can I visit Main Beach with limited mobility?',
        a: 'Yes, by taking an auto/taxi to Belehittal Road and walking only the short final stretch. The sand itself remains the main challenge for wheelchairs and walkers.',
      },
      {
        q: 'Is the beach wheelchair accessible?',
        a: 'Accessibility was not formally verified. Sand is hard to move on with a wheelchair or walker; plan with a helper and confirm the entrance surface locally.',
      },
      {
        q: 'What is the easiest route with kids or seniors?',
        a: 'A taxi/auto to the Belehittal Road side plus a short walk, a shaded seat and a café nearby for rests. Avoid long sand walks in heat.',
      },
    ],
    related: ['facilities-fees-and-restrooms', 'location-and-entrances', 'gokarna-with-children'],
  },

  // ───────────────────────── B. Food & cafés (7) ─────────────────────────
  'food-near-main-beach': {
    slug: 'food-near-main-beach',
    group: 'food',
    title: 'Food near Gokarna Main Beach',
    metaTitle: 'Food Near Gokarna Main Beach: Where to Eat',
    metaDescription:
      'How eateries cluster around the temple/Car Street, Belehittal Road and the beach, and how to choose by meal and route.',
    h1: 'Where to eat near Gokarna Main Beach',
    lead: 'Food near Main Beach splits into three practical zones — plan by where you already are.',
    intro: [
      'Gokarna’s food scene is informal and spread across the old town. The three useful clusters are the Car Street / temple area (vegetarian and snacks), the Belehittal Road / beach side (cafés and longer stays), and farther beach routes like Kudle and Om (for those already doing a beach day).',
      'This guide recommends no specific restaurant. Choose busy, hygienic places, check prices and allergy info yourself, and match the stop to your route.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'The three clusters',
        body: [
          'Car Street and the temple area suit a quick vegetarian bite and local snacks between sights. The Belehittal Road / beach side suits a longer café stop with a sea breeze. Kudle and Om are better if you are already heading that way — don’t assume they are a short walk from Main Beach.',
        ],
      },
      {
        heading: 'Choosing by meal',
        body: [
          'Breakfast and snacks fit Car Street; a relaxed coffee or lunch fits the beach side; dinner after sunset works in town or at a beachfront café.',
        ],
        bullets: [
          'Car Street / temple: vegetarian breakfast, snacks, local sweets.',
          'Belehittal Road / beach: cafés, longer stays, sea view.',
          'Kudle / Om: only if already on a beach-hopping route.',
        ],
        callout:
          'Don’t treat every “near the beach” listing as walkable from Main Beach. Kudle and Om are separate bays reached by walk or road; pick the cluster that matches your plan.',
      },
    ],
    faqs: [
      {
        q: 'Where is the best place to eat near Main Beach?',
        a: 'It depends on your route. Car Street/temple area is best for vegetarian snacks; the Belehittal Road/beach side suits cafés; Kudle/Om only if you are already beach-hopping. This guide names no specific restaurant.',
      },
      {
        q: 'Are there restaurants right on Main Beach?',
        a: 'There are beach-side cafés around the Belehittal Road end, but the densest food is in the town and temple lanes. Verify current names and status locally rather than relying on a fixed list.',
      },
      {
        q: 'Is vegetarian food easy to find?',
        a: 'Yes — the temple town has plenty of vegetarian options, especially around Car Street. See the vegetarian-near-temple guide for that cluster.',
      },
    ],
    related: ['vegetarian-food-near-temple', 'beachfront-cafes', 'breakfast-near-main-beach', 'dinner-after-sunset'],
  },

  'vegetarian-food-near-temple': {
    slug: 'vegetarian-food-near-temple',
    group: 'food',
    title: 'Vegetarian food near the temple',
    metaTitle: 'Vegetarian Food Near Mahabaleshwar Temple, Gokarna',
    metaDescription:
      'Why the temple/Car Street area is the easiest vegetarian cluster, what kinds of food to expect, and how to fit it into a temple visit.',
    h1: 'Vegetarian food near the Mahabaleshwar Temple',
    lead: 'The temple town makes vegetarian food the easy, natural choice around Car Street.',
    intro: [
      'Because Gokarna is a pilgrimage town, the area around the Mahabaleshwar Temple and Car Street has the most straightforward vegetarian eating — simple thalis, snacks, sweets and South Indian breakfast staples.',
      'This is also the most convenient stop if you are combining a temple darshan with a beach visit, since it sits between the two.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'What to expect',
        body: [
          'Expect small, family-run eateries rather than large restaurants: idli, dosa, upma and coffee in the morning; rice-based thalis and snacks through the day.',
        ],
      },
      {
        heading: 'Fitting it into the route',
        body: [
          'A temple visit followed by a Car Street meal, then a walk down to the beach, is a tidy half-day loop. During festivals the lanes get busy, so timings shift.',
        ],
        bullets: [
          'Morning: breakfast near the temple before darshan queues build.',
          'Midday: a vegetarian thali between sights.',
          'Evening: snacks and chai on the way back through town.',
        ],
        callout:
          'This guide recommends no specific outlet. Choose busy, hygienic places and confirm vegetarian status and prices yourself, especially during festival crowds.',
      },
    ],
    faqs: [
      {
        q: 'Is vegetarian food available near the temple?',
        a: 'Yes — the Mahabaleshwar Temple and Car Street area is the easiest vegetarian cluster, with South Indian breakfast items, thalis and snacks.',
      },
      {
        q: 'What vegetarian dishes should I try?',
        a: 'Idli, dosa, upma and filter coffee in the morning; rice thalis and local sweets through the day. Exact menus vary by eatery — confirm on site.',
      },
      {
        q: 'Can I eat vegetarian and still visit the beach same day?',
        a: 'Easily: temple and Car Street sit between the town and the beach, so a meal there fits a half-day temple-and-beach loop.',
      },
    ],
    related: ['mahabaleshwar-temple', 'car-street-walk', 'food-near-main-beach'],
  },

  'breakfast-near-main-beach': {
    slug: 'breakfast-near-main-beach',
    group: 'food',
    title: 'Breakfast near Gokarna Main Beach',
    metaTitle: 'Breakfast Near Gokarna Main Beach: Dosa, Idli & Chai',
    metaDescription:
      'Where to find an early breakfast (dosa, idli, upma, chai) before a beach or temple morning, and how timing affects the lanes.',
    h1: 'Breakfast near Gokarna Main Beach',
    lead: 'An early breakfast sets up a cool morning at the temple or the sand.',
    intro: [
      'South Indian breakfast — idli, dosa, upma, and filter coffee or chai — is widely available in the town and around Car Street, typically from early morning.',
      'Eating before the heat builds is smart: finish breakfast, do the temple or a short beach walk, and rest through midday.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Where to go',
        body: [
          'Car Street and the temple area are the most reliable early spots. Beach-side cafés may open later, so for a truly early bite aim for the town.',
        ],
      },
      {
        heading: 'Timing',
        body: [
          'Small eateries open early but can get busy on festival mornings. A relaxed 7:30–9:00 window usually works before the lanes crowd.',
        ],
        bullets: [
          'Idli/dosa/upma + chai is the standard start.',
          'Carry your own water; don’t assume every stall takes cards.',
          'Pair breakfast with a temple visit or a cool beach walk.',
        ],
        callout:
          'This guide names no specific café. Pick a busy, hygienic place and confirm prices; opening times vary by outlet and season.',
      },
    ],
    faqs: [
      {
        q: 'Where can I get breakfast near Main Beach?',
        a: 'The town and Car Street area, near the temple, have early South Indian breakfast (idli, dosa, upma, chai). Beach cafés may open later.',
      },
      {
        q: 'What time do breakfast places open?',
        a: 'Small eateries typically open early, but exact times vary by outlet and season. A 7:30–9:00 visit usually beats the heat and festival crowds.',
      },
      {
        q: 'Can I have breakfast then go to the beach?',
        a: 'Yes — eat in town, then walk down to the sand for a cool morning. Save the midday heat for shade or a café.',
      },
    ],
    related: ['food-near-main-beach', 'vegetarian-food-near-temple', 'beachfront-cafes'],
  },

  'beachfront-cafes': {
    slug: 'beachfront-cafes',
    group: 'food',
    title: 'Beachfront cafés at Gokarna Main Beach',
    metaTitle: 'Beachfront Cafés Near Gokarna Main Beach',
    metaDescription:
      'The kind of cafés near the Belehittal Road / beach side, what to verify before you go, and how they fit a sunset plan.',
    h1: 'Beachfront cafés near Gokarna Main Beach',
    lead: 'The beach side of town has the relaxed cafés — good for a long coffee, a meal and the sunset.',
    intro: [
      'Around the Belehittal Road and beach approach you’ll find cafés that lean into the sea-breeze mood — places to sit, eat and watch the light change. Examples travellers mention include French Cafe (Chez Christophe), Off Shore Beach Stay and Cafe, and Mantra Cafe, but verify current names, menus and hours locally.',
      'These are best as a deliberate stop rather than a quick bite — pair one with a sunset and a slower pace.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'What to expect',
        body: [
          'Expect café-style food and drinks rather than full local thalis, with a focus on the view and the slow rhythm of the shore. Menus and prices vary by outlet.',
        ],
      },
      {
        heading: 'Before you go',
        body: [
          'Because individual cafés open and close, confirm the current name, menu and hours. Chez Christophe has its own site you can check; others are best confirmed on arrival.',
        ],
        bullets: [
          'Verify the outlet is open before making a long trip.',
          'Check vegetarian options and prices on site.',
          'A beachfront table at sunset is the main draw — arrive earlier for a seat.',
        ],
        callout:
          'This guide names example cafés only to illustrate the type; it is not an endorsement and does not track live status. Confirm locally.',
      },
    ],
    faqs: [
      {
        q: 'Are there cafés on Gokarna Main Beach?',
        a: 'Yes, around the Belehittal Road / beach side you’ll find relaxed cafés. Examples travellers mention include French Cafe (Chez Christophe), Off Shore and Mantra Cafe — verify current status locally.',
      },
      {
        q: 'Which café has the best sunset?',
        a: 'Beachfront spots near the sand are the obvious choice; arrive before sunset for a table. Specific outlets open and close, so confirm on arrival.',
      },
      {
        q: 'Do beach cafés serve vegetarian food?',
        a: 'Most offer some vegetarian options, but menus vary. Check on site rather than assuming, and confirm prices.',
      },
    ],
    related: ['sunset-photography', 'dinner-after-sunset', 'food-near-main-beach'],
  },

  'coastal-karnataka-food': {
    slug: 'coastal-karnataka-food',
    group: 'food',
    title: 'Coastal Karnataka food in Gokarna',
    metaTitle: 'Coastal Karnataka Food in Gokarna: What to Try',
    metaDescription:
      'The coastal-Karnataka dishes worth knowing (rice, coconut, seafood, vegetarian variants) and where they show up around Gokarna.',
    h1: 'Coastal Karnataka food around Gokarna',
    lead: 'Gokarna sits in a coastal-Karnataka food culture — rice, coconut and both vegetarian and seafood traditions.',
    intro: [
      'The local cuisine draws on the Karnataka coast: rice-based dishes, coconut, mild spice and, where offered, fresh seafood. Vegetarian travellers have plenty of choice thanks to the temple town’s culture.',
      'You’ll find these dishes in town eateries and some beach cafés rather than as a single “coastal food” restaurant.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Dishes to know',
        body: [
          'Common elements include neer dosa, rice-based curries, coconut-heavy gravies and local snacks. Seafood appears at non-vegetarian outlets; confirm freshness and preparation yourself.',
        ],
        bullets: [
          'Vegetarian: rice dishes, coconut curries, idli/dosa, local sweets.',
          'Non-vegetarian: coastal seafood at certain eateries — verify freshness.',
          'Drinks: filter coffee, chai, tender coconut water, packed water.',
        ],
      },
      {
        heading: 'Where it appears',
        body: [
          'Town and Car Street eateries cover everyday versions; beach cafés reinterpret some dishes in a café style. Match the stop to your route.',
        ],
        callout:
          'This guide describes the food culture, not a specific restaurant. Confirm vegetarian status, seafood freshness, allergies and prices directly with the outlet.',
      },
    ],
    faqs: [
      {
        q: 'What is coastal Karnataka food like in Gokarna?',
        a: 'Rice-based, coconut-rich and mildly spiced, with both vegetarian and seafood traditions. You’ll find it in town eateries and some beach cafés.',
      },
      {
        q: 'Is seafood available?',
        a: 'Yes at non-vegetarian outlets, but verify freshness and preparation yourself. The temple town also has abundant vegetarian choice.',
      },
      {
        q: 'What vegetarian coastal dishes should I try?',
        a: 'Neer dosa, coconut curries, rice dishes, idli/dosa and local sweets are typical. Confirm exact availability with the eatery.',
      },
    ],
    related: ['food-near-main-beach', 'vegetarian-food-near-temple', 'food-stops-for-beach-trek'],
  },

  'dinner-after-sunset': {
    slug: 'dinner-after-sunset',
    group: 'food',
    title: 'Dinner after sunset at Gokarna',
    metaTitle: 'Dinner After Sunset in Gokarna: Where & How',
    metaDescription:
      'How to plan dinner after a Main Beach sunset, the town vs. beach-café trade-off, and the return-walk caveat.',
    h1: 'Dinner after a Main Beach sunset',
    lead: 'After the sunset, choose between a town meal and a beach-café wind-down — and plan the walk back.',
    intro: [
      'A common rhythm is: sunset on the sand, then dinner. The town (Car Street and nearby lanes) has the widest food choice; beach cafés offer a slower, view-led finish.',
      'The one thing to plan is the return: old-town lanes are darker and quieter at night, so sort transport or a clear walking route before it gets late.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Town vs. beach café',
        body: [
          'Town gives more variety and often earlier, busier kitchens. A beach café gives a relaxed end to the day but may close earlier or run on its own schedule — verify before committing.',
        ],
      },
      {
        heading: 'The return trip',
        body: [
          'If you are staying in town, the walk back is straightforward in familiar lanes. If you are farther out, arrange an auto in advance rather than assuming one is waiting at the beach at night.',
        ],
        bullets: [
          'Eat in town for maximum choice.',
          'Pick a beach café for the mood, but confirm hours.',
          'Pre-arrange return transport if staying outside the town centre.',
        ],
        callout:
          'This guide names no specific restaurant. Choose a busy, hygienic place, confirm prices, and plan the after-dark walk or ride before it gets late.',
      },
    ],
    faqs: [
      {
        q: 'Where should I eat dinner after the sunset?',
        a: 'The town (Car Street area) has the widest choice; beach cafés offer a slower finish. Verify café hours, as some keep their own schedule.',
      },
      {
        q: 'Is it safe to walk back after dark?',
        a: 'Town lanes are walkable if you know the route; they get quiet at night. If staying outside the centre, pre-arrange an auto rather than relying on one at the beach.',
      },
      {
        q: 'Do places stay open late?',
        a: 'Some do, especially in season, but don’t assume every eatery is open late. Confirm on site and plan your return transport.',
      },
    ],
    related: ['beachfront-cafes', 'food-near-main-beach', 'one-day-gokarna'],
  },

  'food-stops-for-beach-trek': {
    slug: 'food-stops-for-beach-trek',
    group: 'food',
    title: 'Food & water stops on the Gokarna beach trek',
    metaTitle: 'Food & Water on the Gokarna Beach Trek',
    metaDescription:
      'Where to refill water, eat and rest on the Main–Kudle–Om–Half Moon–Paradise route, and why you should carry your own too.',
    h1: 'Food and water on the Gokarna beach trek',
    lead: 'The beach-hopping route has stops, but don’t rely on them — carry your own water and some food.',
    intro: [
      'The walk from Main Beach south through Kudle and Om toward Half Moon and Paradise passes cafés and shacks at the bigger bays, but services thin out at the quieter coves.',
      'Because the route is long and exposed, self-sufficiency matters more than finding the perfect stop.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Likely stops',
        body: [
          'Kudle and Om have the most reliable cafés and snack spots. Beyond them, options become occasional; Paradise in particular is remote with little nearby help.',
        ],
      },
      {
        heading: 'What to carry',
        body: [
          'Bring more water than you think you need, some snacks, sun protection and a small first-aid item. Refill where you can, but don’t assume a shop at every bay.',
        ],
        bullets: [
          'Refill at Kudle/Om cafés when open.',
          'Carry 1–2 litres of water per person beyond the bays.',
          'Rest in shade; avoid midday heat on exposed trails.',
        ],
        callout:
          'Services change with season and sea state. Treat cafés as bonus, not plan; your own water and food are the safety net.',
      },
    ],
    faqs: [
      {
        q: 'Where can I get food on the beach trek?',
        a: 'Kudle and Om have the most reliable cafés; farther coves like Half Moon and Paradise have few or seasonal options. Confirm what’s open on the day.',
      },
      {
        q: 'Should I carry my own water?',
        a: 'Yes. Carry more than you expect, plus snacks and sun protection. Refill at the bigger bays when possible, but don’t rely on shops at every stop.',
      },
      {
        q: 'Is it safe to trek hungry or low on water?',
        a: 'No. The route is long and exposed; self-sufficiency is the plan. Eat and refill at Kudle/Om, then continue with your own supplies.',
      },
    ],
    related: ['gokarna-beach-trek', 'kudle-beach-from-main-beach', 'coastal-karnataka-food'],
  },

  // ───────────────────────── C. Other beaches & photography (9) ─────────────────────────
  'main-beach-vs-kudle': {
    slug: 'main-beach-vs-kudle',
    group: 'beaches',
    title: 'Main Beach vs Kudle Beach',
    metaTitle: 'Gokarna Main Beach vs Kudle Beach: Which to Choose?',
    metaDescription:
      'How Main Beach (town-facing, pilgrimage-linked) differs from Kudle (relaxed bay, cafés), and which suits your plan.',
    h1: 'Main Beach vs Kudle Beach',
    lead: 'They are close but different: Main Beach is the town-and-temple shore; Kudle is a relaxed bay for a longer stay.',
    intro: [
      'Main Beach sits at the town’s western edge and is woven into everyday pilgrimage life — temple, fishing and sunset in one stretch. Kudle is a wide bay south of it, more associated with slow beach time, cafés and sunset views.',
      'Neither is “better” universally; the right pick depends on whether you want town-and-temple access or a quieter bay day.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Main Beach',
        body: [
          'Best when you want the classic Gokarna town experience: combine the Mahabaleshwar Temple, the old lanes and the shore in one walk. It is the most “connected” beach.',
        ],
      },
      {
        heading: 'Kudle Beach',
        body: [
          'Best for a longer, calmer sandy stay with cafés and sunset. Access depends on the route and season; the last stretch can be steep in places.',
        ],
      },
      {
        heading: 'How to choose',
        body: [
          'Pick Main Beach for a short, culture-plus-beach visit; pick Kudle for a half-day or full beach day with food and a view.',
        ],
        bullets: [
          'Main Beach: temple + town + quick sunset.',
          'Kudle: relaxed bay, cafés, longer stay.',
          'Both: reachable from town; Kudle needs more walking/road.',
        ],
        callout:
          'Don’t assume Kudle is a short stroll from Main Beach. It is a separate bay with its own access; check the route and season before committing.',
      },
    ],
    faqs: [
      {
        q: 'Should I go to Main Beach or Kudle?',
        a: 'Choose Main Beach for a town-and-temple-plus-beach visit; choose Kudle for a relaxed bay day with cafés and sunset. They are different experiences, not the same shore.',
      },
      {
        q: 'Is Kudle better than Main Beach?',
        a: 'Not objectively — Kudle is calmer and more café-led; Main Beach is more connected to the town and temple. Pick by what your day needs.',
      },
      {
        q: 'Can I do both in one day?',
        a: 'Yes, as a walk or with a road leg. See the Kudle-from-Main-Beach guide for the route and the beach-hop guide if you want to avoid a long trek.',
      },
    ],
    related: ['kudle-beach-from-main-beach', 'main-beach-vs-om', 'beach-hopping-without-trekking'],
  },

  'main-beach-vs-om': {
    slug: 'main-beach-vs-om',
    group: 'beaches',
    title: 'Main Beach vs Om Beach',
    metaTitle: 'Gokarna Main Beach vs Om Beach: Differences',
    metaDescription:
      'How the town-facing Main Beach differs from the famous Om-shaped bays, and what each is actually good for.',
    h1: 'Main Beach vs Om Beach',
    lead: 'Main Beach is about town-and-temple life; Om Beach is about the famous coastline shape and activities.',
    intro: [
      'Om Beach is known for its two curved bays that look like the symbol “Om” from above — a classic Gokarna viewpoint. It is more associated with scenery, boats and a beach-day feel than with the town’s religious core.',
      'Main Beach, by contrast, is where the Arabian Sea meets everyday Gokarna: pilgrims, fishing, and a short walk from the temple.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Main Beach',
        body: [
          'Use it for a fast, culture-linked visit: temple, old lanes and sunset without leaving town. It is the most accessible from the centre.',
        ],
      },
      {
        heading: 'Om Beach',
        body: [
          'Use it for scenery and a longer beach day. Access and crowds vary by season; boats and viewpoints are part of its appeal.',
        ],
      },
      {
        heading: 'Which for you',
        body: [
          'If your time is short and town-focused, Main Beach wins. If you want the Om shape, viewpoints and a fuller beach day, Om is the draw.',
        ],
        bullets: [
          'Main Beach: accessibility + pilgrimage + sunset.',
          'Om Beach: scenery, boats, viewpoint.',
          'Om needs more travel from the town centre.',
        ],
        callout:
          'Om is not a quick walk from Main Beach; it is a separate bay reached by walk, boat or road. Plan the transfer before you go.',
      },
    ],
    faqs: [
      {
        q: 'Is Om Beach better than Main Beach?',
        a: 'They serve different aims. Om is famous for its shape, viewpoints and a beach-day feel; Main Beach is the town-facing, temple-linked shore. Choose by your plan.',
      },
      {
        q: 'Can I see the Om shape from Main Beach?',
        a: 'No — the Om formation is at Om Beach itself. Main Beach is a long straight-ish shore. Go to Om (walk/boat/road) for the viewpoint.',
      },
      {
        q: 'Which is easier to reach?',
        a: 'Main Beach, from the town centre. Om needs a further transfer and varies with season and crowds.',
      },
    ],
    related: ['om-beach-from-main-beach', 'main-beach-vs-kudle', 'gokarna-beach-trek'],
  },

  'kudle-beach-from-main-beach': {
    slug: 'kudle-beach-from-main-beach',
    group: 'beaches',
    title: 'Kudle Beach from Main Beach',
    metaTitle: 'How to Get from Main Beach to Kudle Beach',
    metaDescription:
      'The walk and road options from Main Beach to Kudle, how long it takes, and what to expect at Kudle.',
    h1: 'Getting from Main Beach to Kudle Beach',
    lead: 'Kudle is the next bay south — reachable on foot or by a short road leg, depending on the route.',
    intro: [
      'From Main Beach, Kudle is the closest of the southern bays. The walk follows the cliff/shore path; a road option also exists but the final stretch can be steep.',
      'Plan the return in daylight, because the path and lanes are harder after dark.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'On foot',
        body: [
          'The walking route links the bays along the cliffs. Some sections are steep or slippery, so wear proper footwear and avoid it after dark or in rain.',
        ],
      },
      {
        heading: 'By road',
        body: [
          'A road approach reaches the Kudle side, after which there is often a final walk down. Don’t assume a vehicle gets you onto the sand.',
        ],
      },
      {
        heading: 'At Kudle',
        body: [
          'Expect a wide bay, cafés and sunset views. It suits a longer stay than Main Beach.',
        ],
        bullets: [
          'Wear proper footwear for the trail.',
          'Return before dark.',
          'Carry water; refill at cafés when open.',
        ],
        callout:
          'Kudle is a separate bay, not a short flat stroll. Check the route and season; the trail can be steep or slippery.',
      },
    ],
    faqs: [
      {
        q: 'How do I get from Main Beach to Kudle?',
        a: 'On foot along the cliff/shore path, or by a road leg with a final walk down. The walk can be steep or slippery — wear good footwear and return before dark.',
      },
      {
        q: 'How long is the walk to Kudle?',
        a: 'It is the nearest southern bay but the trail has elevation; allow a relaxed buffer rather than a fixed number, and confirm the current path locally.',
      },
      {
        q: 'Can I drive to Kudle Beach?',
        a: 'A road approach reaches the Kudle side, but the last part is usually on foot. Don’t assume a vehicle reaches the sand.',
      },
    ],
    related: ['main-beach-vs-kudle', 'om-beach-from-main-beach', 'gokarna-beach-trek'],
  },

  'om-beach-from-main-beach': {
    slug: 'om-beach-from-main-beach',
    group: 'beaches',
    title: 'Om Beach from Main Beach',
    metaTitle: 'How to Reach Om Beach from Main Beach',
    metaDescription:
      'Walking, boat and road ways to reach the Om-shaped bays from Main Beach, plus viewpoint and return tips.',
    h1: 'Reaching Om Beach from Main Beach',
    lead: 'Om is farther than Kudle — plan walk, boat or road, and a daylight return.',
    intro: [
      'Om Beach lies south of Main Beach and is reached by walk (often via Kudle), by local boat in suitable sea conditions, or by a road approach. Access and crowds vary by season.',
      'The reward is the famous two-bay “Om” shape and a longer beach day with viewpoints.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Options',
        body: [
          'Walking via Kudle is the common land route; boats connect the bays when the sea is calm (agree fare and return time first); a road approach reaches the Om side with a final walk.',
        ],
      },
      {
        heading: 'At Om',
        body: [
          'The viewpoint of the Om shape is the headline; boats and cafés add to a beach day. Crowds build in peak season.',
        ],
      },
      {
        heading: 'Return',
        body: [
          'Plan return transport in daylight. Boats depend on sea state; roads need a pre-arranged ride if you are not walking back.',
        ],
        bullets: [
          'Agree any boat fare and return time before boarding.',
          'Check sea state before a boat leg.',
          'Return before dark.',
        ],
        callout:
          'Om is not a quick walk from Main Beach. Choose walk/boat/road by season and fitness, and lock in the return first.',
      },
    ],
    faqs: [
      {
        q: 'How do I get from Main Beach to Om Beach?',
        a: 'Walk via Kudle, take a local boat in calm seas (agree fare and return time), or use a road approach with a final walk. Access varies by season.',
      },
      {
        q: 'Can I see the Om shape easily?',
        a: 'The two curved bays are visible from the Om-side viewpoint. It is a separate bay from Main Beach, reached by walk, boat or road.',
      },
      {
        q: 'Is a boat to Om safe?',
        a: 'Boats run in suitable sea conditions. Agree the fare and return time beforehand and check the day’s sea state; don’t assume service in rough weather.',
      },
    ],
    related: ['main-beach-vs-om', 'half-moon-beach', 'gokarna-beach-trek'],
  },

  'half-moon-beach': {
    slug: 'half-moon-beach',
    group: 'beaches',
    title: 'Half Moon Beach',
    metaTitle: 'Half Moon Beach Gokarna: How to Reach & Tips',
    metaDescription:
      'The quiet cove south of Om, how to reach it by walk or boat, and why access is seasonal and remote.',
    h1: 'Half Moon Beach',
    lead: 'A smaller, quieter cove south of Om — peaceful, but with little nearby help.',
    intro: [
      'Half Moon Beach is a compact cove reached from the Om/Half Moon trail or by boat depending on season and sea state. It is quieter than the main bays and less serviced.',
      'Because it is remote, plan self-sufficiency and a clear return.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Access',
        body: [
          'The walk continues south from Om along the cliff path; boats also connect the bays when the sea allows. The trail can be steep or slippery.',
        ],
      },
      {
        heading: 'What to know',
        body: [
          'Expect few facilities and little nearby assistance. Carry water, food, sun protection and a plan for the return in daylight.',
        ],
        bullets: [
          'Remote — don’t assume shops or help.',
          'Return before dark.',
          'Check sea state before any boat leg.',
        ],
        callout:
          'Half Moon is a quiet cove, not a served beach. Access is trail/sea dependent; verify locally and don’t assume it is open in monsoon or rough seas.',
      },
    ],
    faqs: [
      {
        q: 'How do I reach Half Moon Beach?',
        a: 'By the cliff trail south from Om, or by boat when the sea allows. The route can be steep or slippery; check locally.',
      },
      {
        q: 'Is Half Moon Beach worth it?',
        a: 'If you want a quiet cove away from the main bays, yes — but it has few facilities and little nearby help. Go self-sufficient.',
      },
      {
        q: 'Can I visit in monsoon?',
        a: 'Don’t assume access. Trails are slippery and boats depend on sea state; verify locally before planning a trip.',
      },
    ],
    related: ['paradise-beach', 'gokarna-beach-trek', 'om-beach-from-main-beach'],
  },

  'paradise-beach': {
    slug: 'paradise-beach',
    group: 'beaches',
    title: 'Paradise Beach',
    metaTitle: 'Paradise Beach Gokarna: Access & Safety',
    metaDescription:
      'The farthest cove, how it connects from Om/Half Moon, why it is remote, and return planning.',
    h1: 'Paradise Beach',
    lead: 'The farthest southern cove — secluded, and the one to plan most carefully.',
    intro: [
      'Paradise Beach sits farther south, usually reached by a longer walk or boat from Om/Half Moon. It is the most remote of the Gokarna bays.',
      'Remote means little help nearby and a real need to plan the return in daylight.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Getting there',
        body: [
          'The common route is a longer walk or boat from Om/Half Moon. Sea state and trail condition decide what is practical on the day.',
        ],
      },
      {
        heading: 'Planning the return',
        body: [
          'Because it is far and quiet, arrange the return before you go: a boat with an agreed return time, or a walk back in daylight with enough water.',
        ],
        bullets: [
          'Most remote cove — minimal help.',
          'Agree boat return time, or walk back in daylight.',
          'Carry ample water and sun protection.',
        ],
        callout:
          'Paradise is the farthest and least-serviced bay. Treat it as a planned expedition, not a casual stroll from Main Beach.',
      },
    ],
    faqs: [
      {
        q: 'How do I get to Paradise Beach?',
        a: 'Usually by a longer walk or boat from Om/Half Moon. Sea state and trail condition decide the practical route — verify locally.',
      },
      {
        q: 'Is Paradise Beach safe?',
        a: 'It is remote with little nearby help. Plan the return in daylight (boat return time or a walked return) and carry water and sun protection.',
      },
      {
        q: 'Can I visit Paradise from Main Beach directly?',
        a: 'Not directly — it is the farthest cove, reached via the southern bays. Plan it as part of a longer beach route, not a quick trip.',
      },
    ],
    related: ['half-moon-beach', 'beach-hopping-without-trekking', 'gokarna-beach-trek'],
  },

  'gokarna-beach-trek': {
    slug: 'gokarna-beach-trek',
    group: 'beaches',
    title: 'The Gokarna beach trek',
    metaTitle: 'Gokarna Beach Trek: Route, Time & Difficulty',
    metaDescription:
      'The Main–Kudle–Om–Half Moon–Paradise trail: distance, time, difficulty, water, and when to avoid it.',
    h1: 'The Gokarna beach trek',
    lead: 'A south-bound string of bays joined by cliff paths and boat links — scenic but demanding.',
    intro: [
      'The classic Gokarna trek links Main Beach south through Kudle and Om to Half Moon and Paradise. It is a coastal walk with elevation changes, not a flat promenade.',
      'Plan it as a half-day to full-day effort with water, sun protection and a daylight return.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Route & time',
        body: [
          'The full string to Paradise is long; many do Main→Kudle→Om as a day and treat Half Moon/Paradise as extensions. Exact times depend on fitness, heat and the path.',
        ],
      },
      {
        heading: 'Difficulty & safety',
        body: [
          'Sections are steep or slippery, especially after rain. Wear proper footwear, carry water, and avoid after dark.',
        ],
        bullets: [
          'Wear trail footwear, not flip-flops for the cliffs.',
          'Carry 1–2 litres of water per person beyond the bays.',
          'Start early; finish before dark.',
          'Skip the trail in monsoon or rough seas.',
        ],
        callout:
          'The trek is scenic but serious in heat and after rain. Boats can shorten legs but depend on sea state — agree fare and return time first.',
      },
    ],
    faqs: [
      {
        q: 'How long is the Gokarna beach trek?',
        a: 'The full Main→Kudle→Om→Half Moon→Paradise string is long; many do Main–Kudle–Om in a day. Exact time depends on fitness, heat and the path.',
      },
      {
        q: 'Is the trek difficult?',
        a: 'It has steep/slippery sections and heat exposure. Wear proper footwear, carry water, and avoid after dark or in rain.',
      },
      {
        q: 'Can I use boats instead of walking?',
        a: 'Yes, local boats connect bays in suitable sea conditions. Agree the fare and return time before boarding and check the day’s sea state.',
      },
    ],
    related: ['kudle-beach-from-main-beach', 'om-beach-from-main-beach', 'beach-hopping-without-trekking'],
  },

  'beach-hopping-without-trekking': {
    slug: 'beach-hopping-without-trekking',
    group: 'beaches',
    title: 'Beach-hopping without the long trek',
    metaTitle: 'Gokarna Beaches Without Trekking: Road & Boat',
    metaDescription:
      'How to see Kudle, Om, Half Moon and Paradise using road and boat links instead of the cliff trail.',
    h1: 'Gokarna beaches without the long trek',
    lead: 'You don’t have to walk the whole cliff path to enjoy the bays — road and boat links shorten it.',
    intro: [
      'If the trail sounds too much, use road approaches to reach Kudle or Om, then optional boat hops between bays. This keeps the experience accessible to more travellers.',
      'The trade-off is planning transfers: roads need a final walk, and boats depend on sea state.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Road first',
        body: [
          'Reach Kudle or Om by road, then walk the short final stretch. This avoids the longest cliff sections while still giving you the bays.',
        ],
      },
      {
        heading: 'Boat hops',
        body: [
          'Between Om/Half Moon/Paradise, boats run in calm seas. Agree fare and return time, and check sea state before boarding.',
        ],
      },
      {
        heading: 'Who it suits',
        body: [
          'Families, slower travellers and anyone who finds the cliff trail too much. It also pairs well with a stay near a specific bay.',
        ],
        bullets: [
          'Road to Kudle/Om, then short walk.',
          'Boats between farther coves in calm seas.',
          'Pre-arrange return transport.',
        ],
        callout:
          '“Without trekking” still means some walking at each bay. Don’t assume a vehicle reaches the sand; plan the final approach on foot.',
      },
    ],
    faqs: [
      {
        q: 'Can I see the beaches without the cliff trek?',
        a: 'Yes — use road approaches to Kudle or Om, then optional boat hops between bays. You’ll still walk short stretches at each beach.',
      },
      {
        q: 'Are boats reliable for beach-hopping?',
        a: 'They run in suitable sea conditions. Agree fare and return time first and check the day’s sea state; they’re not guaranteed in rough weather.',
      },
      {
        q: 'Which bay is easiest without trekking?',
        a: 'Kudle is the closest and most road-friendly; Om is next. Half Moon and Paradise need a boat or longer trail, so plan those as extensions.',
      },
    ],
    related: ['paradise-beach', 'main-beach-vs-kudle', 'kudle-beach-from-main-beach'],
  },

  'sunset-photography': {
    slug: 'sunset-photography',
    group: 'beaches',
    title: 'Sunset photography at Gokarna Main Beach',
    metaTitle: 'Gokarna Main Beach Sunset Photography Guide',
    metaDescription:
      'Where to stand, when to arrive, and what light to expect for sunset and golden-hour photos at Main Beach.',
    h1: 'Sunset photography at Gokarna Main Beach',
    lead: 'The west-facing shore makes Main Beach a straightforward sunset spot — plan the light, not just the location.',
    intro: [
      'Because Gokarna faces the Arabian Sea to the west, Main Beach gives a clean sunset over the water. The golden hour before sunset is the most forgiving light.',
      'A beachfront café seat pairs well with the shoot if you want a relaxed setup.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Where to stand',
        body: [
          'The open sand near the Belehittal Road end works for a clean horizon. Arrive 30–45 minutes before sunset to catch the warm light and the pre-glow.',
        ],
      },
      {
        heading: 'Light & timing',
        body: [
          'Check the day’s sunset time and arrive early. Monsoon clouds can give moody light; clear days give stronger colour.',
        ],
        bullets: [
          'Arrive before golden hour for softer light.',
          'Keep a respectful distance from people at prayer.',
          'A beachfront café gives a stable, elevated-ish vantage.',
        ],
        callout:
          'For the famous “Om” shape you need Om Beach’s viewpoint, not Main Beach. Main Beach gives a clean sea sunset.',
      },
    ],
    faqs: [
      {
        q: 'Where is the best sunset at Gokarna Main Beach?',
        a: 'The open west-facing sand near the Belehittal Road end gives a clean horizon sunset. Arrive 30–45 minutes early for golden-hour light.',
      },
      {
        q: 'Can I photograph the Om shape from Main Beach?',
        a: 'No — that viewpoint is at Om Beach. Main Beach offers a sea sunset, not the Om formation.',
      },
      {
        q: 'What time should I arrive for photos?',
        a: 'About 30–45 minutes before sunset for golden hour. Check the day’s sunset time and avoid disturbing people at prayer.',
      },
    ],
    related: ['beachfront-cafes', 'main-beach-vs-om', 'one-day-gokarna'],
  },

  // ───────────────────────── D. Temples & culture (5) ─────────────────────────
  'mahabaleshwar-temple': {
    slug: 'mahabaleshwar-temple',
    group: 'culture',
    title: 'Mahabaleshwar Temple from Main Beach',
    metaTitle: 'Mahabaleshwar Temple Near Gokarna Main Beach',
    metaDescription:
      'The Shaiva centre tied to the Atmalinga legend, visiting order, dress and photography rules, and how it links to the beach.',
    h1: 'Mahabaleshwar Temple and Main Beach',
    lead: 'The temple is the religious heart of Gokarna and a short walk from the beach via the old town.',
    intro: [
      'The Mahabaleshwar Temple is Gokarna’s principal Shaiva shrine, tied to the Atmalinga legend in which Ravana is made to set the linga down at Gokarna. It remains a living pilgrimage site, not a dated historical monument.',
      'Many visitors pair a temple darshan with a beach visit, since the shore is part of the local religious landscape — some devotees bathe before darshan.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Visiting order',
        body: [
          'A common pattern is temple first (cooler, quieter early), then the old lanes and a walk down to the beach. During festivals, expect crowds and adjust timing.',
        ],
      },
      {
        heading: 'Rules & respect',
        body: [
          'Follow local dress, photography and entry guidance at the temple. Keep a respectful distance from rituals and from people bathing at the shore.',
        ],
        bullets: [
          'Dress modestly; remove footwear where required.',
          'Ask before photographing people or rituals.',
          'Combine with Car Street food and a beach walk.',
        ],
        callout:
          'The Atmalinga story is mythology and living tradition, not documented dated history. Treat the temple as an active place of worship.',
      },
    ],
    faqs: [
      {
        q: 'How far is Mahabaleshwar Temple from Main Beach?',
        a: 'It is in the town, a short walk from the beach via the old lanes. The two are part of one Gokarna visit.',
      },
      {
        q: 'What is the temple’s connection to the beach?',
        a: 'In local practice some devotees bathe at the shore before temple darshan. The beach is part of Gokarna’s religious landscape, though bathing is custom, not mandatory.',
      },
      {
        q: 'Are there photography rules at the temple?',
        a: 'Follow local guidance; ask before photographing people or rituals, and dress modestly. It is an active place of worship.',
      },
    ],
    related: ['maha-ganapati-temple', 'koti-tirtha', 'beach-pilgrimage-customs', 'half-day-temple-beach'],
  },

  'maha-ganapati-temple': {
    slug: 'maha-ganapati-temple',
    group: 'culture',
    title: 'Maha Ganapati Temple',
    metaTitle: 'Maha Ganapati Temple, Gokarna: Visit Guide',
    metaDescription:
      'The Ganesha shrine linked to the Atmalinga legend, its place in the temple-area walk, and visiting notes.',
    h1: 'Maha Ganapati Temple',
    lead: 'A Ganesha shrine in the temple area, tied to the same legend that defines Gokarna.',
    intro: [
      'The Maha Ganapati Temple is associated with Ganesha’s role in the Atmalinga story — the deity who, as a boy, made Ravana set the linga down at Gokarna. It sits within the temple-area pedestrian zone.',
      'It is an easy add-on to a Mahabaleshwar Temple and Car Street walk.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'In the temple walk',
        body: [
          'Because it is in the temple precinct, combine it with the Mahabaleshwar Temple and Koti Tirtha as one pedestrian loop through the old town.',
        ],
      },
      {
        heading: 'Visiting notes',
        body: [
          'Follow local dress and photography guidance; keep a respectful distance from rituals.',
        ],
        bullets: [
          'Part of the temple-area walk.',
          'Pair with Mahabaleshwar Temple and Koti Tirtha.',
          'Respect active worship.',
        ],
        callout:
          'The Ganesha link is legend, not dated history. Treat the temple as a living place of worship.',
      },
    ],
    faqs: [
      {
        q: 'What is the Maha Ganapati Temple known for?',
        a: 'It is linked to Ganesha’s role in the Atmalinga legend of Gokarna and sits in the temple-area pedestrian zone.',
      },
      {
        q: 'Can I combine it with the main temple?',
        a: 'Yes — it is part of the same temple-area walk with Mahabaleshwar Temple and Koti Tirtha.',
      },
      {
        q: 'Are there photos allowed?',
        a: 'Follow local guidance and ask before photographing people or rituals. It is an active place of worship.',
      },
    ],
    related: ['mahabaleshwar-temple', 'koti-tirtha', 'car-street-walk'],
  },

  'koti-tirtha': {
    slug: 'koti-tirtha',
    group: 'culture',
    title: 'Koti Tirtha',
    metaTitle: 'Koti Tirtha, Gokarna: Sacred Pool Guide',
    metaDescription:
      'The sacred tank in Gokarna’s religious landscape, its role in rituals, and how to visit respectfully.',
    h1: 'Koti Tirtha',
    lead: 'A key water body in Gokarna’s religious landscape, used in temple rituals.',
    intro: [
      'Koti Tirtha is a sacred tank within the Gokarna temple complex, important in local ritual life. It is part of the same pedestrian zone as the temples.',
      'Because it is active ritual space, the right approach is respectful observation rather than casual leisure.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Role & visit',
        body: [
          'Include it in the temple-area walk with the Mahabaleshwar and Maha Ganapati temples. Keep a respectful distance during ceremonies.',
        ],
      },
      {
        heading: 'Etiquette',
        body: [
          'Follow local guidance, avoid disturbing rituals, and ask before photographing people at the tank.',
        ],
        bullets: [
          'Part of the temple precinct.',
          'Active ritual space — observe respectfully.',
          'Combine with the temple walk.',
        ],
        callout:
          'Koti Tirtha is religious infrastructure, not a bathing or leisure pool for visitors. Treat it as sacred space.',
      },
    ],
    faqs: [
      {
        q: 'What is Koti Tirtha?',
        a: 'A sacred tank in the Gokarna temple complex, important in local ritual life and part of the temple-area walk.',
      },
      {
        q: 'Can visitors bathe in Koti Tirtha?',
        a: 'It is active ritual space, not a visitor bathing pool. Observe respectfully and follow local guidance.',
      },
      {
        q: 'How do I include it in my visit?',
        a: 'Pair it with the Mahabaleshwar and Maha Ganapati temples as one pedestrian loop through the old town.',
      },
    ],
    related: ['mahabaleshwar-temple', 'beach-pilgrimage-customs', 'maha-ganapati-temple'],
  },

  'car-street-walk': {
    slug: 'car-street-walk',
    group: 'culture',
    title: 'Car Street walk, Gokarna',
    metaTitle: 'Car Street Walk: Gokarna’s Old Town & Markets',
    metaDescription:
      'The old-town lane linking temples, markets and food, and how to walk it between the beach and the shrines.',
    h1: 'The Car Street walk',
    lead: 'Car Street is the old-town spine connecting the temple precinct, markets and food.',
    intro: [
      'Car Street runs through Gokarna’s old town, linking the temple area with small shops, snack stalls and the everyday rhythm of a pilgrimage town.',
      'It is the natural pedestrian connector between Main Beach and the shrines — and the best place for a vegetarian bite.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'What you’ll find',
        body: [
          'Small eateries, stalls and the temple approach. It is lively in season and during festivals, quieter mid-day.',
        ],
      },
      {
        heading: 'Walking it',
        body: [
          'Use it as the link: beach → Car Street (food) → temples, or temples → Car Street → beach. Wear comfortable footwear for the lanes.',
        ],
        bullets: [
          'Best for vegetarian snacks and local life.',
          'Connects beach and temple precinct.',
          'Crowds build during festivals.',
        ],
        callout:
          'Car Street is a working old-town lane, not a designed promenade. Expect narrow, busy passages at peak times.',
      },
    ],
    faqs: [
      {
        q: 'What is Car Street in Gokarna?',
        a: 'The old-town lane linking the temple precinct with small shops, snack stalls and everyday town life — and the best spot for vegetarian food.',
      },
      {
        q: 'Does Car Street connect the beach and temples?',
        a: 'Yes, it is the natural pedestrian spine between Main Beach and the shrines, with food along the way.',
      },
      {
        q: 'When is Car Street busiest?',
        a: 'In season and during festivals. Mid-day is usually calmer; early morning suits a temple-and-food loop.',
      },
    ],
    related: ['vegetarian-food-near-temple', 'mahabaleshwar-temple', 'koti-tirtha'],
  },

  'beach-pilgrimage-customs': {
    slug: 'beach-pilgrimage-customs',
    group: 'culture',
    title: 'Beach & pilgrimage customs at Gokarna',
    metaTitle: 'Gokarna Beach & Pilgrimage Customs Explained',
    metaDescription:
      'Why some devotees bathe at Main Beach before temple darshan, how to respect rituals, and the line between custom and rule.',
    h1: 'Beach and pilgrimage customs',
    lead: 'Main Beach is part of Gokarna’s religious life — understanding that explains a lot you’ll see.',
    intro: [
      'In local Shaiva practice, some devotees bathe at the shore before visiting the Mahabaleshwar Temple. It is a religious custom, not a requirement for all visitors.',
      'Because the beach doubles as pilgrimage space, respectful behaviour around rituals, bathing and photography matters.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'The custom',
        body: [
          'The shore-to-temple sequence is part of Gokarna’s living tradition. Visitors are welcome on the beach but should give space to those practising it.',
        ],
      },
      {
        heading: 'How to respect it',
        body: [
          'Keep distance from bathing and prayer, avoid photographing people without asking, and follow any local guidance.',
        ],
        bullets: [
          'Don’t walk through rituals or bathing areas.',
          'Ask before photographing people.',
          'Keep noise and alcohol away from sacred space.',
        ],
        callout:
          'Custom is not the same as a universal rule. The beach is public and open to all; the pilgrimage practice is one layer of its use.',
      },
    ],
    faqs: [
      {
        q: 'Why do some people bathe at Main Beach?',
        a: 'In local Shaiva practice, some devotees bathe at the shore before temple darshan. It is a religious custom, not mandatory for visitors.',
      },
      {
        q: 'As a visitor, how should I behave?',
        a: 'Give space to rituals and bathing, ask before photographing people, and follow local guidance. The beach is public but also pilgrimage space.',
      },
      {
        q: 'Is the beach closed during rituals?',
        a: 'Not generally — it remains a public shore. Specific stretches may be busy during events; follow on-site signage and courtesy.',
      },
    ],
    related: ['mahabaleshwar-temple', 'koti-tirtha', 'swimming-and-sea-safety'],
  },

  // ───────────────────────── E. Itineraries (7) ─────────────────────────
  '90-minute-visit': {
    slug: '90-minute-visit',
    group: 'itineraries',
    title: 'A 90-minute visit to Gokarna Main Beach',
    metaTitle: '90 Minutes at Gokarna Main Beach: Quick Visit',
    metaDescription:
      'A tight plan for a short stop: the fastest walk, a sunset or quick look, and what to skip if time is short.',
    h1: 'Gokarna Main Beach in 90 minutes',
    lead: 'Short on time? Main Beach is the one to pick — it is the closest to the town.',
    intro: [
      'With only about 90 minutes, focus on the beach itself: a quick walk from Belehittal Road, time on the sand, and either a sunrise/sunset or a cool break.',
      'Skip the longer southern bays and the full temple circuit; those need half a day or more.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'The tight plan',
        body: [
          'Auto/taxi to Belehittal Road, short walk to the sand, 45–60 minutes on the shore (or for sunset), then back. Keep it simple.',
        ],
        bullets: [
          'Arrive via Belehittal Road to cut the walk.',
          'Spend the time on the sand, not transfers.',
          'Skip Kudle/Om and the full temple loop.',
        ],
      },
      {
        heading: 'If you have a little more',
        body: [
          'Add a quick Car Street snack or a brief temple glance, but protect the return time.',
        ],
        callout:
          'For 90 minutes, Main Beach beats the farther bays — it is the only one walkable from the town centre without a big transfer.',
      },
    ],
    faqs: [
      {
        q: 'Can I see Gokarna Main Beach in 90 minutes?',
        a: 'Yes — take an auto/taxi to Belehittal Road, walk to the sand, spend 45–60 minutes there, and return. Keep transfers short.',
      },
      {
        q: 'What should I skip with little time?',
        a: 'Skip Kudle/Om and the full temple circuit; they need half a day or more. Focus on the beach itself.',
      },
      {
        q: 'Is 90 minutes enough for photos?',
        a: 'Enough for a clean sea sunset or a quick look. For the Om-shape viewpoint you’d need Om Beach, which is farther.',
      },
    ],
    related: ['half-day-temple-beach', 'location-and-entrances', 'one-day-gokarna'],
  },

  'half-day-temple-beach': {
    slug: 'half-day-temple-beach',
    group: 'itineraries',
    title: 'Half-day temple & beach plan',
    metaTitle: 'Half-Day Gokarna: Temple + Main Beach',
    metaDescription:
      'A 3–4 hour loop combining Mahabaleshwar Temple, Car Street food and Main Beach.',
    h1: 'Half-day: temple and Main Beach',
    lead: 'The classic Gokarna combo — shrine, old town and shore in one loop.',
    intro: [
      'With half a day you can do the signature loop: Mahabaleshwar Temple, a Car Street bite, the old lanes, and Main Beach for a walk and sunset.',
      'It balances culture and the coast without the long southern trek.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'The loop (3–4 hours)',
        body: [
          '1) Morning temple darshan. 2) Car Street snack. 3) Walk the old lanes. 4) Down to Main Beach for sand and sunset.',
        ],
        bullets: [
          'Temple early to beat heat and queues.',
          'Food on Car Street between sights.',
          'Beach for the cooler evening window.',
        ],
      },
      {
        heading: 'Tips',
        body: [
          'During festivals, start earlier and expect crowds. Carry water and sun protection for the beach leg.',
        ],
        callout:
          'This half-day stays in town — no long transfers. Add the southern bays only if you have a full day.',
      },
    ],
    faqs: [
      {
        q: 'What fits in a half-day at Gokarna?',
        a: 'A temple-and-beach loop: Mahabaleshwar Temple, Car Street food, old lanes, and Main Beach for a walk and sunset — about 3–4 hours.',
      },
      {
        q: 'Temple first or beach first?',
        a: 'Temple first, while it is cool and quieter, then the beach in the cooler evening window.',
      },
      {
        q: 'Can I add Kudle in half a day?',
        a: 'Tightly. The half-day works best staying in town; save Kudle/Om for a full day.',
      },
    ],
    related: ['90-minute-visit', 'one-day-gokarna', 'mahabaleshwar-temple'],
  },

  'one-day-gokarna': {
    slug: 'one-day-gokarna',
    group: 'itineraries',
    title: 'One day in Gokarna from Main Beach',
    metaTitle: 'One Day in Gokarna: Main Beach Itinerary',
    metaDescription:
      'A full-day plan starting at Main Beach: temple, old town, a southern bay, and dinner after sunset.',
    h1: 'One day in Gokarna',
    lead: 'Main Beach as the base for a full day — culture, coast and a sunset finish.',
    intro: [
      'A full day lets you combine the temple, the old town, Main Beach and one southern bay (Kudle or Om), then dinner after sunset.',
      'Pace it: cool morning for the temple, midday rest or café, late-afternoon beach, evening bay and dinner.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'The day (7–8 hours)',
        body: [
          '1) Temple + Car Street. 2) Midday rest/café. 3) Main Beach walk. 4) Kudle or Om (walk/boat/road). 5) Sunset and dinner.',
        ],
        bullets: [
          'Start at the temple in the cool morning.',
          'Use midday for shade or a café.',
          'Finish with a bay and dinner.',
        ],
      },
      {
        heading: 'Transfers',
        body: [
          'For the southern bay, choose walk, boat or road by season and fitness, and pre-arrange the return.',
        ],
        callout:
          'One day covers a lot but not everything. Half Moon/Paradise are better as a second day or a dedicated trek.',
      },
    ],
    faqs: [
      {
        q: 'What can I do in one day in Gokarna?',
        a: 'Temple + Car Street, a Main Beach walk, one southern bay (Kudle or Om), then sunset and dinner — about 7–8 hours.',
      },
      {
        q: 'Should I add Om or Kudle?',
        a: 'One is enough for a day. Pick by access: Kudle is closer, Om needs more travel. Save Half Moon/Paradise for another day.',
      },
      {
        q: 'How do I end the day?',
        a: 'Sunset on a bay and dinner in town or at a beach café; pre-arrange return transport if staying outside the centre.',
      },
    ],
    related: ['two-day-gokarna', 'half-day-temple-beach', 'dinner-after-sunset'],
  },

  'two-day-gokarna': {
    slug: 'two-day-gokarna',
    group: 'itineraries',
    title: 'Two days in Gokarna',
    metaTitle: 'Two Days in Gokarna: Culture + Beaches',
    metaDescription:
      'Splitting culture and beaches across two days, with a southern-bay trek and a stay near the beach or town.',
    h1: 'Two days in Gokarna',
    lead: 'Enough time to separate the temple day from the beach day — and actually relax.',
    intro: [
      'Day one: temples, Car Street and Main Beach. Day two: the southern bays (Kudle, Om, maybe Half Moon/Paradise) at a slower pace.',
      'A two-day plan also makes a stay practical — near the beach for the coast, or in town for the temples.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Day one — culture',
        body: [
          'Mahabaleshwar Temple, Maha Ganapati, Koti Tirtha, Car Street food, then Main Beach for sunset.',
        ],
      },
      {
        heading: 'Day two — coast',
        body: [
          'A slower southern-bay day: Kudle and Om, with Half Moon/Paradise as extensions if energy and sea allow.',
        ],
        bullets: [
          'Separate the two moods for less rushing.',
          'Pick a stay by your priority (beach vs town).',
          'Keep the beach day flexible with weather.',
        ],
        callout:
          'Two days lets you do both the temple circuit and a real beach day without cramming. See the stays guides for where to base.',
      },
    ],
    faqs: [
      {
        q: 'How should I split two days in Gokarna?',
        a: 'Day one for temples, Car Street and Main Beach; day two for the southern bays (Kudle, Om, maybe Half Moon/Paradise) at a slower pace.',
      },
      {
        q: 'Is two days enough for Gokarna?',
        a: 'Yes for the main sights and beaches. It separates culture and coast so neither feels rushed.',
      },
      {
        q: 'Where should I stay for two days?',
        a: 'Near the beach for the coast, or in town for the temples. See the stays guides for the trade-off.',
      },
    ],
    related: ['one-day-gokarna', 'gokarna-with-children', 'stays-near-main-beach'],
  },

  'gokarna-with-children': {
    slug: 'gokarna-with-children',
    group: 'itineraries',
    title: 'Gokarna with children',
    metaTitle: 'Gokarna with Kids: Family Visit Guide',
    metaDescription:
      'A slow family plan: shade, water, sun protection, safe shore time and a low-walking approach.',
    h1: 'Gokarna with children',
    lead: 'Keep it slow, shady and sea-safe — Main Beach suits a family stop more than the long trek.',
    intro: [
      'Families do best with a relaxed plan: a cool-hour beach visit, shade and water, and no long cliff walks. Main Beach is the easiest base from the town.',
      'The sea-safety rule is the priority: children only in the water where lifeguards indicate it is safe, never unsupervised at the edge.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'A family-friendly plan',
        body: [
          'Morning temple glance, midday rest/café, then a cool beach visit with shade and water. Avoid midday sun and long treks.',
        ],
        bullets: [
          'Carry water, hats and sun protection.',
          'Use a taxi/auto to Belehittal Road to cut walking.',
          'Children only in water where lifeguards say safe.',
        ],
      },
      {
        heading: 'What to skip',
        body: [
          'The full southern trek and remote coves are hard with kids. Keep to Main Beach and maybe a short Kudle look if energy allows.',
        ],
        callout:
          'For accessibility with prams or tired legs, see the low-walking guide. The sand itself is the main challenge for wheels.',
      },
    ],
    faqs: [
      {
        q: 'Is Gokarna good with kids?',
        a: 'Yes for a relaxed visit: cool-hour beach time, shade, water and the temple. Avoid long treks and midday sun.',
      },
      {
        q: 'Can children swim?',
        a: 'Only where lifeguards indicate it is safe, and never unsupervised at the edge. On rough or monsoon days, keep them away from the water.',
      },
      {
        q: 'How do I reduce walking with children?',
        a: 'Take a taxi/auto to Belehittal Road and walk only the short final stretch; use cafés for shade and rest.',
      },
    ],
    related: ['low-walking-accessibility', 'two-day-gokarna', 'solo-visitor-safety'],
  },

  'solo-visitor-safety': {
    slug: 'solo-visitor-safety',
    group: 'itineraries',
    title: 'Solo visitor safety at Gokarna',
    metaTitle: 'Gokarna Solo Travel: Safety & Daylight Tips',
    metaDescription:
      'Daylight planning, sea-safety, return transport and respectful behaviour for solo travellers.',
    h1: 'Solo visitor safety',
    lead: 'Gokarna is manageable solo with simple rules: daylight, sea caution and a planned return.',
    intro: [
      'Solo travellers do well keeping to daylight hours for beaches and trails, respecting sea-safety guidance, and arranging return transport before it gets late.',
      'The town is walkable and the beach is close, which makes a solo trip straightforward if you plan the edges.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Practical safety',
        body: [
          'Do beach and trail legs in daylight, follow lifeguard/sea guidance, and pre-arrange any return ride from farther bays.',
        ],
        bullets: [
          'Beach-hop in daylight only.',
          'Agree boat fare and return time.',
          'Keep small cash and a charged phone.',
        ],
      },
      {
        heading: 'Respect & comfort',
        body: [
          'Dress modestly around temples, ask before photographing people, and choose busy, hygienic eateries.',
        ],
        callout:
          'Solo travel here is mostly about timing: finish remote or after-dark plans while it is light and you have a clear way back.',
      },
    ],
    faqs: [
      {
        q: 'Is Gokarna safe for solo travellers?',
        a: 'Yes, with basic rules: daylight for beaches/trails, sea-safety caution, and a planned return. The town and Main Beach are easy to navigate.',
      },
      {
        q: 'Any solo-specific risks?',
        a: 'Remote coves and after-dark returns. Keep beach-hopping to daylight and arrange transport before it gets late.',
      },
      {
        q: 'What should I carry solo?',
        a: 'Water, sun protection, small cash and a charged phone. Agree any boat fare and return time before boarding.',
      },
    ],
    related: ['gokarna-with-children', 'one-day-gokarna', 'swimming-and-sea-safety'],
  },

  'rainy-day-gokarna': {
    slug: 'rainy-day-gokarna',
    group: 'itineraries',
    title: 'Rainy-day Gokarna',
    metaTitle: 'Gokarna in Rain: Alternative Plan',
    metaDescription:
      'What to do when the sea is off-limits: temples, old town, food and covered or short outdoor stops.',
    h1: 'A rainy-day plan for Gokarna',
    lead: 'When the monsoon rules out the sea, switch to the town, temples and food.',
    intro: [
      'In heavy rain or rough seas, keep swimming off the plan and lean into Gokarna’s land side: the Mahabaleshwar Temple, Car Street, and coastal food.',
      'Short, covered or café-based stops work better than long beach walks in the wet.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Land-based plan',
        body: [
          'Temple and Car Street in drier spells, cafés for rests, and a brief old-town walk. Avoid cliff trails in rain.',
        ],
        bullets: [
          'Skip the beach trek in wet weather.',
          'Use cafés and the temple for cover.',
          'Carry a rain layer and watch for slippery lanes.',
        ],
      },
      {
        heading: 'Food focus',
        body: [
          'A rainy day is a good day for vegetarian food near the temple and a slow coffee in town.',
        ],
        callout:
          'Treat the monsoon as a no-sea season. The town, temples and food are the plan; the shore is for brief, careful looks.',
      },
    ],
    faqs: [
      {
        q: 'What can I do in Gokarna on a rainy day?',
        a: 'Temples, Car Street, cafés and coastal food. Keep swimming off the plan and avoid cliff trails in the wet.',
      },
      {
        q: 'Can I still see the beach in rain?',
        a: 'Brief, careful looks are fine, but skip long walks and the trek. Prioritise the town and temples.',
      },
      {
        q: 'Is rainy-day Gokarna worth it?',
        a: 'For culture and food, yes and with fewer crowds. For the sea, no — plan a land-based visit.',
      },
    ],
    related: ['monsoon-beach-guide', 'two-day-gokarna', 'vegetarian-food-near-temple'],
  },

  // ───────────────────────── F. Where to stay (2) ─────────────────────────
  'stays-near-main-beach': {
    slug: 'stays-near-main-beach',
    group: 'stays',
    title: 'Stays near Gokarna Main Beach',
    metaTitle: 'Where to Stay Near Gokarna Main Beach',
    metaDescription:
      'How to choose a stay by proximity to the beach vs. the temple/town, and what to verify before booking.',
    h1: 'Stays near Gokarna Main Beach',
    lead: 'Pick a stay by what you’ll do most — the beach, or the temples and town.',
    intro: [
      'Gokarna’s stays range from simple town rooms to beach-side cottages. The main split is: near Main Beach/Belehittal Road for the shore, or in town for the temple and food.',
      'This guide does not list or rank specific properties and is not a booking service; it helps you choose by location and need.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'By location',
        body: [
          'Beach-side stays suit a slow coast day; town stays suit temple visits and food. Consider how you’ll move between them — often a short walk or auto.',
        ],
      },
      {
        heading: 'What to verify',
        body: [
          'Confirm exactly how far the property is from the sand or the temple, what is included, and current prices — listings can be vague about the final walk.',
        ],
        bullets: [
          'Ask the real walking distance to the beach.',
          'Check festival/season availability early.',
          'Confirm what “near the beach” actually means.',
        ],
        callout:
          'This guide is independent and recommends no property. Verify location, facilities and price directly with the provider before booking.',
      },
    ],
    faqs: [
      {
        q: 'Where should I stay near Main Beach?',
        a: 'Choose by your focus: beach-side for the shore, town for temples and food. Verify the actual walking distance to the sand before booking.',
      },
      {
        q: 'Are beachfront stays worth it?',
        a: 'If your plan is coastal and slow, yes. If you’ll spend time at the temple and Car Street, a town stay may be more practical.',
      },
      {
        q: 'How do I avoid a misleading “near beach” listing?',
        a: 'Ask the exact walking distance and route to the sand, and check season availability early. This guide ranks no properties.',
      },
    ],
    related: ['main-beach-vs-kudle-stays', 'location-and-entrances', 'two-day-gokarna'],
  },

  'main-beach-vs-kudle-stays': {
    slug: 'main-beach-vs-kudle-stays',
    group: 'stays',
    title: 'Stay at Main Beach or Kudle?',
    metaTitle: 'Main Beach vs Kudle Stay: Which Base?',
    metaDescription:
      'The trade-off between basing at Main Beach (town + temple) versus Kudle (quiet bay), and who each suits.',
    h1: 'Stay at Main Beach or Kudle?',
    lead: 'Your base changes the whole trip — town access vs. a quiet bay.',
    intro: [
      'Staying near Main Beach keeps you close to the town, the temple and food, with easy short walks. Staying at Kudle trades that convenience for a calmer bay and café scene.',
      'Neither is “better” — it depends on whether you want connection or quiet.',
    ],
    updated: '30 October 2026',
    sections: [
      {
        heading: 'Main Beach base',
        body: [
          'Best for temple visits, Car Street food and quick shore access. You are in the town’s rhythm.',
        ],
      },
      {
        heading: 'Kudle base',
        body: [
          'Best for a relaxed bay day with cafés and sunset. Access to town needs a walk or road leg.',
        ],
      },
      {
        heading: 'Who each suits',
        body: [
          'Main Beach suits culture-plus-beach and short stays; Kudle suits a slower, sea-focused trip.',
        ],
        bullets: [
          'Main Beach: town, temple, food, easy access.',
          'Kudle: quiet bay, cafés, sunset.',
          'Check the real walk/road to each from your stay.',
        ],
        callout:
          'This guide ranks no property. Verify the actual distance and access with the provider; “near” can mean different walks.',
      },
    ],
    faqs: [
      {
        q: 'Should I stay at Main Beach or Kudle?',
        a: 'Main Beach for town, temple and food access; Kudle for a quiet bay with cafés. It depends on whether you want connection or calm.',
      },
      {
        q: 'Is Kudle more peaceful than Main Beach?',
        a: 'Generally yes — it is a separate bay with a slower feel. But reaching town from Kudle needs a walk or road leg.',
      },
      {
        q: 'Which is better for a short trip?',
        a: 'Main Beach, for easy access to the temple, food and the shore without a big transfer.',
      },
    ],
    related: ['stays-near-main-beach', 'main-beach-vs-kudle', 'kudle-beach-from-main-beach'],
  },
};

export const TOPIC_SLUGS: string[] = Object.keys(TOPICS);

export function getTopic(slug: string): Topic | undefined {
  return TOPICS[slug];
}

export function getRelatedTopics(slug: string): Topic[] {
  const t = TOPICS[slug];
  if (!t) return [];
  return t.related.map((r) => TOPICS[r]).filter(Boolean) as Topic[];
}
