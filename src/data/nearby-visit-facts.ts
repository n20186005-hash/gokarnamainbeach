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
  'yana-caves': {
    en: { hours: "Daily 08:00–18:00.", fees: "Karnataka Tourism lists a forest entry fee of ₹20–₹50 per person. Carry cash for parking and the plastic deposit.", information: 'https://karnatakatourism.org/en/attractions/yana-caves/' },
    kn: { hours: "ಪ್ರತಿದಿನ 08:00–18:00.", fees: "ಕರ್ನಾಟಕ ಪ್ರವಾಸೋದ್ಯಮದ ಪ್ರಕಾರ ಅರಣ್ಯ ಪ್ರವೇಶಕ್ಕೆ ತಲಾ ₹20–₹50. ವಾಹನ ನಿಲುಗಡೆ ಮತ್ತು ಪ್ಲಾಸ್ಟಿಕ್ ಠೇವಣಿಗೆ ನಗದು ಇಡಿ.", information: 'https://karnatakatourism.org/en/attractions/yana-caves/' },
  },
  'magod-falls': {
    en: { hours: "Daily 09:00–18:00.", information: 'https://karnatakatourism.org/en/attractions/magod-falls/' },
    kn: { hours: "ಪ್ರತಿದಿನ 09:00–18:00.", information: 'https://karnatakatourism.org/en/attractions/magod-falls/' },
  },
  'attiveri-bird-sanctuary': {
    en: { hours: "Daily 06:00–18:00.", information: 'https://karnatakatourism.org/en/experiences/attiveri-bird-sanctuary/' },
    kn: { hours: "ಪ್ರತಿದಿನ 06:00–18:00.", information: 'https://karnatakatourism.org/en/experiences/attiveri-bird-sanctuary/' },
  },
  'murudeshwar-temple': {
    en: { hours: "Morning darshan 06:00–13:00. Evening darshan 15:00–20:30.", fees: "Budget ₹10–₹20 for the optional Raja Gopuram lift, as listed by Karnataka Tourism.", information: 'https://karnatakatourism.org/en/destinations/murudeshwara/' },
    kn: { hours: "ಬೆಳಗಿನ ದರ್ಶನ 06:00–13:00. ಸಂಜೆಯ ದರ್ಶನ 15:00–20:30.", fees: "ರಾಜಗೋಪುರದ ಐಚ್ಛಿಕ ಲಿಫ್ಟ್‌ಗೆ ಕರ್ನಾಟಕ ಪ್ರವಾಸೋದ್ಯಮ ಸೂಚಿಸುವ ₹10–₹20 ಇಡಿ.", information: 'https://karnatakatourism.org/en/destinations/murudeshwara/' },
  },
  'sonda-vadiraja-mutt': {
    en: { hours: "Morning 05:00–08:00. Evening 17:30–19:30.", information: 'https://www.sodematha.in/' },
    kn: { hours: "ಬೆಳಿಗ್ಗೆ 05:00–08:00. ಸಂಜೆ 17:30–19:30.", information: 'https://www.sodematha.in/' },
  },
  'sharavathi-mangrove-boardwalk': {
    en: { hours: "Daily 09:00–18:00, as listed by the Honavar visitor guide.", information: 'https://honavar.com/activities/mangrove-boardwalk/' },
    kn: { hours: "ಹೊನ್ನಾವರ ಸಂದರ್ಶಕರ ಮಾರ್ಗದರ್ಶಿಯ ಪ್ರಕಾರ ಪ್ರತಿದಿನ 09:00–18:00.", information: 'https://honavar.com/activities/mangrove-boardwalk/' },
  },
};
