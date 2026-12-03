export interface Person {
  name: string;
  role: string;
  organisation?: string;
  bio: string;
  photo: string;
  objectPosition?: string;
}

export const coFounders: Person[] = [
  {
    name: 'Radhakrishnan K.',
    role: 'Co-Founder',
    bio: 'Radha pioneered modern grocery retail in India, from Foodworld, the country’s first supermarket chain, to opening 1,000+ Reliance Fresh and Hypermarket stores as CEO. He later led Future FreshFoods, founded Grocermax (acquired by Tata in 2017) and ran StarQuik.',
    photo: '/images/about/team/radhakrishnan-k.webp',
    objectPosition: '50% 35%',
  },
  {
    name: 'Ashim Jolly',
    role: 'Co-Founder',
    bio: 'Ashim has built and scaled three startups, including Haptik, where he was COO through its US$100M acquisition by Reliance Jio, and was previously Head of Business Development (Sales) at WeWork. A Cornell engineer and OnDeck Founder Fellow, he has backed 40+ startups as an angel investor.',
    photo: '/images/about/team/ashim-jolly.webp',
    objectPosition: '70% 15%',
  },
];

export const clientPartners: Person[] = [
  {
    name: 'Naren Rajagopal',
    role: 'Client Partner',
    bio: 'Naren brings cross-functional experience across legal, accounting and operations from Tata Trent and Lumina Datamatics. He leads legal and operational infrastructure at IBEC.',
    photo: '/images/about/team/naren-rajagopal.webp',
    objectPosition: '60% 42%',
  },
  {
    name: 'Lance Fernandes',
    role: 'Client Partner',
    bio: 'Lance brings a strong foundation in sports business from JioStar, Procam, MCA and GS Worldwide. He now channels that into building retail, sports and FMCG ventures at IBEC.',
    photo: '/images/about/team/lance-fernandes.webp',
    objectPosition: '45% 35%',
  },
  {
    name: 'Ankit Chandhok',
    role: 'Client Partner',
    bio: 'Ankit brings a decade of operator experience: he co-organised India’s largest TEDx conference, co-built a private community of India’s business and cultural leaders, and led teams from a handful to hundreds.',
    photo: '/images/about/team/ankit-chandhok.jpg',
    objectPosition: '50% 40%',
  },
  {
    name: 'Yash Tyagi',
    role: 'Strategic Partnerships & Alliances',
    bio: 'Yash works at the seam of government, industry and capital: Independent External Consultant to the India AI Mission at MeitY, where he led coordination for the India AI Impact Summit 2026, with earlier roles at India Global Forum, ORF’s Raisina Dialogue and AICTE.',
    photo: '/images/about/team/yash-tyagi.webp',
    objectPosition: '50% 25%',
  },
];

export const backedBy: Person[] = [
  {
    name: 'Frank Piasecki',
    role: 'Managing Director',
    organisation: 'The Catenary Fund',
    bio: 'Frank is Managing Director of The Catenary Fund, investing in financial services and fintech, and a Director of Piasecki Aircraft Corporation. He spent 21 years as President of ACTIV Financial Systems, the real-time market data company, after leading business development at Primark.',
    photo: '/images/about/backed-by/frank-piasecki.webp',
    objectPosition: '50% 35%',
  },
  {
    name: 'Kumar Rajagopalan',
    role: 'CEO',
    organisation: 'Retailers Association of India',
    bio: 'Kumar is CEO of the Retailers Association of India and sits on ONDC’s steering committee and advisory council. A chartered accountant, he was earlier Executive Director and COO of Crossword Bookstores, held leadership roles at Shoppers Stop and headed IBM’s retail solutions business in India.',
    photo: '/images/about/backed-by/kumar-rajagopalan.webp',
    objectPosition: '50% 35%',
  },
  {
    name: 'Nicolas Dumoulin',
    role: 'Senior Managing Director',
    organisation: 'South East Asia, Michael Page',
    bio: 'Nicolas leads Michael Page’s Southeast Asia business from Bangkok, covering Thailand, Vietnam, Malaysia, Indonesia and the Philippines. In 20+ years with PageGroup he spent 12 building its India business, including five as Managing Director India.',
    photo: '/images/about/backed-by/nicolas-dumoulin.webp',
    objectPosition: '50% 35%',
  },
  {
    name: 'Zarik Nabi',
    role: 'Chief Commercial Officer',
    organisation: 'Tabby',
    bio: 'Zarik is Chief Commercial Officer at Tabby in Dubai, where he has led cards, wallets, payments and lending since 2021. Before that he ran marketing for LazyPay at PayU, having co-founded and operated consumer and fintech startups in Mumbai.',
    photo: '/images/about/backed-by/zarik-nabi.webp',
    objectPosition: '50% 35%',
  },
  {
    name: 'Sachin Bajaj',
    role: 'Founder and Managing Director',
    organisation: 'Global Cricket School',
    bio: 'Sachin founded the Global Cricket School in Mumbai in 2011 and has run it as Managing Director since. He is also a Partner at Triarchh.',
    photo: '/images/about/backed-by/sachin-bajaj.jpg',
    objectPosition: '50% 35%',
  },
  {
    name: 'Monil Shah',
    role: 'Managing Partner',
    organisation: 'BIG FIVE INC',
    bio: 'Monil is Managing Partner of BIG FIVE INC, a paper stationery business he has taken into new geographies since 2015. Earlier he owned Plecto Plast and worked as a derivatives analyst at ENAM Securities, after a PGDBM in Finance from SIES.',
    photo: '/images/about/backed-by/monil-shah.webp',
    objectPosition: '50% 35%',
  },
  {
    name: 'Steven Enamakel',
    role: 'Founder',
    organisation: 'TinyHumans',
    bio: 'Steven is building AI memory infrastructure at TinyHumans, after founding ZeroLend, a decentralised money market that grew past US$300M in liquidity, and MahaDAO. A University of Toronto computer scientist and economist, he also runs the software studio Vezures.',
    photo: '/images/about/backed-by/steven-enamakel.webp',
    objectPosition: '50% 35%',
  },
  {
    name: 'Anand Madhavan',
    role: 'AI Product Executive',
    organisation: 'Everpure',
    bio: 'Anand leads AI products at Everpure (formerly Pure Storage), where he built the GenAI CoPilot platform, and founded yFounders.ai. In 15+ years in product he has been VP of Product at Bird and led AI products at 24/7.ai, Chegg and Yahoo.',
    photo: '/images/about/backed-by/anand-madhavan.webp',
    objectPosition: '50% 35%',
  },
  {
    name: 'Jitendra Agrawal',
    role: 'Executive Vice President Engineering',
    organisation: 'JioHotstar',
    bio: 'Jitendra runs engineering at JioHotstar as Executive Vice President, having earlier been VP of Engineering at Hotstar and Global CTO of CARS24. An IIT Bombay graduate, he was SVP Technology at Lendingkart and CTO of Springboard.',
    photo: '/images/about/backed-by/jitendra-agrawal.jpg',
    objectPosition: '50% 35%',
  },
  {
    name: 'Shiv Shanker Gupta',
    role: 'Founder Partner',
    organisation: 'Shiv Saroj & Associates',
    bio: 'Shiv is Founder Partner of Shiv Saroj & Associates, chartered accountants and business consultants. A Fellow Chartered Accountant with over 30 years in statutory audit, tax and consulting, he leads a team of 40+.',
    photo: '/images/about/backed-by/shiv-shanker-gupta.webp',
    objectPosition: '50% 35%',
  },
];

export const teamQuote = {
  quote:
    'The next wave of value creation in India will not only be digital. It will be physical, operational, and consumption-led.',
  attribution: 'IBEC INDIA',
};

export const collectiveCallout = {
  title: 'The Collective',
  description:
    'Beyond the core team: founders and senior specialists we bring into client engagements when the work needs their expertise.',
};

