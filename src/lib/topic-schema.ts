// JSON-LD helpers for the English topic pages.
// Topic pages deliberately do NOT include an AggregateRating: the Google Maps
// rating is shown on the page as a third-party snapshot, not as site-collected data.
const FALLBACK = 'https://gokarnamainbeach.com';

export interface TopicFaqItem {
  q: string;
  a: string;
}

export function topicBreadcrumb(site: string | undefined, slug: string, title: string) {
  const base = site || FALLBACK;
  const home = new URL('/en/', base).toString();
  const here = new URL(`/en/${slug}/`, base).toString();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Gokarna Main Beach guide', item: home },
      { '@type': 'ListItem', position: 2, name: title, item: here },
    ],
  };
}

export function topicWebPage(site: string | undefined, slug: string, title: string, description: string) {
  const base = site || FALLBACK;
  const here = new URL(`/en/${slug}/`, base).toString();
  const attractionId = new URL('/en/#attraction', base).toString();
  const home = new URL('/en/', base).toString();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': here,
    name: title,
    description,
    url: here,
    about: { '@type': 'TouristAttraction', '@id': attractionId },
    inLanguage: 'en-IN',
    isPartOf: { '@type': 'WebSite', name: 'Gokarna Main Beach Guide', url: home },
  };
}

export function topicFaqSchema(faqs: TopicFaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
