import { BRAND } from '../utils/constants'

const SITE_URL = 'https://photoholicstudio.com'

export default function StructuredData() {
  const ldOrg = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#organization`,
    name: BRAND.name,
    image: `${SITE_URL}/images/logo.png`,
    url: SITE_URL,
    telephone: BRAND.phone,
    email: BRAND.email,
    description:
      'Award-winning cinematic wedding videography and photography. We craft timeless love stories through the language of cinema.',
    priceRange: '₹₹₹',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
    },
    sameAs: [
      BRAND.instagramLink,
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '200',
      bestRating: '5',
    },
  }

  const ldWebsite = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: BRAND.name,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
  }

  const ldServices = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Wedding Videography & Photography',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'Country', name: 'India' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Wedding Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cinematic Wedding Films', description: 'Award-winning 4K cinematic wedding films' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding Photography', description: 'Editorial wedding photography' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Pre-Wedding Shoots', description: 'Concept-driven pre-wedding films and photos' } },
      ],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldOrg) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldWebsite) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldServices) }}
      />
    </>
  )
}
