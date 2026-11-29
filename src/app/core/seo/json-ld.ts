import { FAQ } from '../data/faq';
import { LOCATIONS } from '../data/locations';
import { DOCTOR, SITE, SOCIAL } from '../data/site-content';
import { CONFIRMED_TREATMENTS } from '../data/treatments';

/**
 * JSON-LD (schema.org): Physician + MedicalClinic por local + MedicalProcedure + FAQPage + WebSite.
 * Sem AggregateRating/Review e sem campos inventados (AGENTS.md §8).
 */
export function buildJsonLd(): object {
  const base = SITE.url;
  const id = (frag: string) => (base ? `${base}/#${frag}` : `#${frag}`);

  const clinics = LOCATIONS.map((loc) => ({
    '@type': 'MedicalClinic',
    '@id': id(`local-${loc.id}`),
    name: loc.clinic,
    address: {
      '@type': 'PostalAddress',
      streetAddress: loc.street,
      addressLocality: loc.city,
      addressRegion: loc.state,
      addressCountry: 'BR',
      ...(loc.zip ? { postalCode: loc.zip } : {}),
    },
    ...(loc.whatsapp ? { telephone: `+${loc.whatsapp.replace(/\D/g, '')}` } : {}),
  }));

  const physician = {
    '@type': 'Physician',
    '@id': id('dra-leticia-marques'),
    name: DOCTOR.name,
    alternateName: DOCTOR.fullName,
    description: `Médica que atua em ${DOCTOR.practiceArea} em Fortaleza – CE.`,
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'CRM-CE',
      value: '26541',
    },
    // medicalSpecialty somente com RQE confirmado.
    ...(DOCTOR.rqe && DOCTOR.specialty ? { medicalSpecialty: DOCTOR.specialty } : {}),
    knowsAbout: [
      'Saúde da pele',
      'Estética médica',
      ...CONFIRMED_TREATMENTS.map((t) => t.name),
    ],
    ...(SOCIAL.instagram ? { sameAs: [SOCIAL.instagram] } : {}),
    ...(base ? { url: `${base}/`, image: `${base}/img/dra-retrato-1080.webp` } : {}),
    areaServed: { '@type': 'City', name: 'Fortaleza' },
    // Locais de atendimento (MedicalClinic é um Place). hospitalAffiliation exige Hospital, por isso não é usado.
    location: clinics.map((c) => ({ '@id': c['@id'] })),
  };

  const procedures = CONFIRMED_TREATMENTS.map((t) => ({
    '@type': 'MedicalProcedure',
    name: t.name,
    description: t.summary,
    performer: { '@id': physician['@id'] },
  }));

  const faq = {
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const website = {
    '@type': 'WebSite',
    '@id': id('website'),
    name: SITE.name,
    inLanguage: 'pt-BR',
    ...(base ? { url: `${base}/` } : {}),
    publisher: { '@id': physician['@id'] },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [website, physician, ...clinics, ...procedures, faq],
  };
}
