export interface ClientLogo {
  name: string;
  src: string;
  width: number;
  height: number;
  scale?: number;
}

export const clientLogos: ClientLogo[] = [
  { name: 'Walkaroo', src: '/logos/walkaroo.avif', width: 328, height: 100 },
  { name: 'Reliance Industries Limited', src: '/logos/reliance-industries.svg', width: 2560, height: 1772 },
  { name: 'TYGA', src: '/logos/tyga.svg', width: 652, height: 127 },
  { name: 'Takkaiah / Delicious', src: '/logos/delicious.webp', width: 411, height: 252 },
  { name: 'Srilola', src: '/logos/srilola.webp', width: 496, height: 252 },
  { name: 'Padmaja Herbs & Foods', src: '/logos/padmaja.webp', width: 328, height: 328, scale: 1.25 },
  { name: 'Haradin', src: '/logos/haradin.webp', width: 328, height: 328, scale: 1.25 },
  { name: 'Nufasal', src: '/logos/nufasal.webp', width: 328, height: 328, scale: 1.25 },
  { name: 'Mizon', src: '/logos/mizon.webp', width: 660, height: 189 },
  { name: 'Green Shoots', src: '/logos/green-shoots.webp', width: 800, height: 304 },
  { name: 'Kavi Trivedi EduConsultants', src: '/logos/kavi-trivedi.webp', width: 660, height: 154 },
  { name: 'Body Revival', src: '/logos/body-revival.webp', width: 400, height: 400 },
  { name: 'JustWalkIndia', src: '/logos/justwalkindia.svg', width: 106, height: 84 },
  { name: 'Applyz', src: '/logos/applyz.svg', width: 2080, height: 551 },
  { name: 'Millet Marvels', src: '/logos/millet-marvels.png', width: 800, height: 413 },
  { name: 'Surasa', src: '/logos/surasa.png', width: 384, height: 91 },
  { name: 'The Farmers Store', src: '/logos/the-farmers-store.webp', width: 328, height: 328, scale: 1.25 },
  { name: 'Wicked Gud', src: '/logos/wicked-gud.webp', width: 303, height: 303, scale: 1.15 },
];

export interface CaseStudySummary {
  slug: string;
  brand: string;
  tags: string[];
  headline: string;
  summary: string;
  logo: string;
}

export const caseStudies: Record<string, CaseStudySummary> = {
  'green-shoots': {
    slug: 'green-shoots',
    brand: 'Green Shoots',
    tags: ['Agriculture', 'Venture Build'],
    headline: 'A banana ripening business, built from zero',
    summary:
      'Rajasthan’s interior towns were eating bananas that travelled 1,000 km loose, ripened far away and arrived bruised. IBEC built Green Shoots with its founders to fix that, from the plan to a live ripening hub.',
    logo: '/logos/green-shoots.webp',
  },
  applyz: {
    slug: 'applyz',
    brand: 'ApplyZ',
    tags: ['Education', 'Venture Build', 'Digital Product'],
    headline: 'A founder’s expertise, rebuilt as a platform',
    summary:
      'For 24 years, a founder-led study-abroad practice grew on referrals. IBEC rebranded it as ApplyZ and built the business model and the digital product behind it.',
    logo: '/logos/applyz.svg',
  },
  mizon: {
    slug: 'mizon',
    brand: 'Mizon',
    tags: ['HoReCa', 'Business Model', 'Go-to-Market'],
    headline: 'From marketplace to procurement platform',
    summary:
      'Mizon set out to supply hotels, restaurants and caterers. IBEC helped it decide what to become, and built the supply side, the go-to-market and the data foundation.',
    logo: '/logos/mizon.webp',
  },
  tyga: {
    slug: 'tyga',
    brand: 'TYGA',
    tags: ['Retail', 'Venture Build'],
    headline: 'A men’s fashion brand, built from zero',
    summary:
      'Walkaroo, India’s third-largest footwear company, wanted a second growth engine. IBEC built TYGA, a men’s fashion retail brand in Kerala, from the first positioning line to a live store.',
    logo: '/logos/tyga.svg',
  },
  justwalkindia: {
    slug: 'justwalkindia',
    brand: '#JustWalkIndia',
    tags: ['Sports', 'Intellectual Property'],
    headline: 'A walking movement, made sponsor-ready',
    summary:
      '#JustWalkIndia is a walking event IP for India’s everyday walkers. IBEC gave it a business case, a pitch for every industry and a pipeline to take it to.',
    logo: '/logos/justwalkindia.svg',
  },
  'body-revival': {
    slug: 'body-revival',
    brand: 'Body Revival',
    tags: ['Wellness', 'Growth Operations'],
    headline: 'A premium Ayurveda brand, rebuilt to sell',
    summary:
      'Body Revival makes Ayurvedic formulations in Jaipur, led by a ₹25,000 product. IBEC rebuilt how it sells: a measured funnel, a structured call centre, a CRM-run order flow and a services vertical.',
    logo: '/logos/body-revival.webp',
  },
};

