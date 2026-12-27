// Schema.org / JSON-LD Bausteine.
// Alle Seiten teilen sich EINEN verknüpften "Knowledge Graph" über feste @id's.
// So verstehen Google und KI-Systeme: Website → gehört zu → Unternehmen → geführt von → Person.
import { site, services } from './site';

const U = site.url;
export const ids = {
  business: `${U}/#business`,
  person: `${U}/#ben-ulmer`,
  website: `${U}/#website`,
  logo: `${U}/#logo`,
};

export function baseGraph() {
  const sameAs = site.sameAs.length ? { sameAs: site.sameAs } : {};
  return [
    {
      '@type': ['ProfessionalService', 'LocalBusiness'],
      '@id': ids.business,
      name: site.brand,
      alternateName: 'Ben Ulmer Webdesign',
      description: site.description,
      url: `${U}/`,
      logo: { '@type': 'ImageObject', '@id': ids.logo, url: `${U}/logo.png`, width: 512, height: 512 },
      image: `${U}/og/default.png`,
      email: site.email,
      telephone: site.phone,
      foundingDate: site.founded,
      founder: { '@id': ids.person },
      address: {
        '@type': 'PostalAddress',
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
      areaServed: [
        { '@type': 'City', name: 'Stuttgart' },
        { '@type': 'AdministrativeArea', name: 'Region Stuttgart' },
        { '@type': 'State', name: 'Baden-Württemberg' },
        { '@type': 'Country', name: 'Deutschland' },
      ],
      knowsAbout: [
        'Webdesign', 'Conversion-Optimierung', 'Verkaufspsychologie', 'Copywriting',
        'Suchmaschinenoptimierung (SEO)', 'Generative Engine Optimization (GEO)', 'Local SEO',
        'Kundenportale', 'Meta Ads', 'Recruiting-Websites', 'Websites für Handwerksbetriebe',
        'Anfrage-Systeme', 'Vertriebsautomatisierung', 'Lead-Management', 'Marketing-Automatisierung', 'Prozessautomatisierung',
      ],
      slogan: site.tagline,
      knowsLanguage: 'de',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Leistungen',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.short, url: `${U}${(s as any).href ?? `/leistungen/${s.slug}/`}` },
        })),
      },
      ...sameAs,
    },
    {
      '@type': 'Person',
      '@id': ids.person,
      name: site.person,
      jobTitle: site.jobTitle,
      url: `${U}/ueber-uns/`,
      worksFor: { '@id': ids.business },
      knowsAbout: ['Verkaufspsychologie', 'Webdesign', 'Conversion-Optimierung', 'SEO', 'GEO', 'Meta Ads', 'Vertriebsautomatisierung', 'Anfrage-Systeme'],
      ...sameAs,
    },
    {
      '@type': 'WebSite',
      '@id': ids.website,
      url: `${U}/`,
      name: site.brand,
      inLanguage: 'de-DE',
      publisher: { '@id': ids.business },
    },
  ];
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Startseite', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${U}${it.path}`,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
    })),
  };
}

export function serviceSchema(o: { name: string; description: string; path: string; price?: number; serviceType?: string }) {
  return {
    '@type': 'Service',
    '@id': `${U}${o.path}#service`,
    name: o.name,
    serviceType: o.serviceType ?? o.name,
    description: o.description,
    url: `${U}${o.path}`,
    provider: { '@id': ids.business },
    areaServed: { '@type': 'Country', name: 'Deutschland' },
    ...(o.price
      ? { offers: { '@type': 'Offer', priceCurrency: 'EUR', price: o.price, priceSpecification: { '@type': 'PriceSpecification', minPrice: o.price, priceCurrency: 'EUR' } } }
      : {}),
  };
}

export function articleSchema(o: { title: string; description: string; path: string; published: string; modified: string }) {
  return {
    '@type': 'Article',
    '@id': `${U}${o.path}#article`,
    headline: o.title,
    description: o.description,
    url: `${U}${o.path}`,
    datePublished: o.published,
    dateModified: o.modified,
    inLanguage: 'de-DE',
    author: { '@id': ids.person },
    publisher: { '@id': ids.business },
    mainEntityOfPage: `${U}${o.path}`,
    image: `${U}/og/default.png`,
  };
}
