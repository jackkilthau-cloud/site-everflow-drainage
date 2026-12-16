import b from '../data/business.json';

export const bizId = `${b.domain}/#business`;

export function localBusiness() {
  const dayMap: Record<string, string> = { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' };
  return {
    '@context': 'https://schema.org',
    '@type': b.schemaType,
    '@id': bizId,
    name: b.name,
    url: b.domain,
    logo: `${b.domain}/logo.png`,
    image: `${b.domain}/og.jpg`,
    telephone: b.phoneE164,
    address: { '@type': 'PostalAddress', streetAddress: b.address.street, addressLocality: b.address.city, addressRegion: b.address.region, postalCode: b.address.postal, addressCountry: b.address.country },
    geo: { '@type': 'GeoCoordinates', latitude: b.geo.lat, longitude: b.geo.lng },
    openingHoursSpecification: b.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days.map((d) => dayMap[d]), opens: h.opens, closes: h.closes })),
    areaServed: b.areas.map((a) => ({ '@type': 'City', name: a.name })),
    hasMap: b.googleMapsUrl,
    knowsLanguage: b.languages,
    aggregateRating: { '@type': 'AggregateRating', ratingValue: b.rating.value, reviewCount: b.rating.count, bestRating: 5 },
    makesOffer: b.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${b.domain}/services/${s.slug}` } })),
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${b.domain}${it.path}` })) };
}
