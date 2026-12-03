export interface Capability {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

export interface ChannelLogo {
  name: string;
  src: string;
  width: number;
  height: number;
}

export interface Practice {
  slug: string;
  number: string;
  title: string;
  eyebrow: string;
  cardSummary: string;
  intro: string;
  capabilities: Capability[];
  relatedCaseStudies: string[];
  hasChannelGrid?: boolean;
}

export const distributionChannels: ChannelLogo[] = [
  { name: 'Reliance Retail', src: '/logos/channels/reliance-retail.webp', width: 133, height: 66 },
  { name: "Spencer's", src: '/logos/channels/spencers.webp', width: 129, height: 31 },
  { name: 'DMart', src: '/logos/channels/dmart.webp', width: 237, height: 58 },
  { name: 'Star Bazaar', src: '/logos/channels/star-bazaar.webp', width: 259, height: 194 },
  { name: 'Meesho', src: '/logos/channels/meesho.webp', width: 224, height: 50 },
  { name: 'Flipkart', src: '/logos/channels/flipkart.webp', width: 374, height: 102 },
  { name: 'JioMart', src: '/logos/channels/jiomart.webp', width: 148, height: 148 },
  { name: 'bigbasket', src: '/logos/channels/bigbasket.webp', width: 136, height: 178 },
  { name: 'Amazon', src: '/logos/channels/amazon.webp', width: 296, height: 93 },
  { name: 'Snapdeal', src: '/logos/channels/snapdeal.webp', width: 172, height: 39 },
  { name: 'Nykaa', src: '/logos/channels/nykaa.webp', width: 154, height: 56 },
  { name: 'Blinkit', src: '/logos/channels/blinkit.webp', width: 187, height: 52 },
  { name: 'Zepto', src: '/logos/channels/zepto.webp', width: 384, height: 129 },
  { name: 'Instamart', src: '/logos/channels/instamart.webp', width: 251, height: 105 },
  { name: 'bbnow', src: '/logos/channels/bbnow.webp', width: 280, height: 280 },
  { name: 'Flipkart Minutes', src: '/logos/channels/flipkart-minutes.webp', width: 263, height: 90 },
  { name: 'udaan', src: '/logos/channels/udaan.webp', width: 205, height: 198 },
  { name: 'Hyperpure', src: '/logos/channels/hyperpure.webp', width: 360, height: 360 },
  { name: 'Mizon', src: '/logos/channels/mizon.webp', width: 240, height: 103 },
];

export const practices: Practice[] = [
  {
    slug: 'consulting',
    number: '01',
    title: 'Consulting',
    eyebrow: 'STRATEGY TO EXECUTION',
    cardSummary:
      'We close the space between the strategy on paper and the work your people actually do.',
    intro:
      'We help businesses improve performance, solve problems and run more efficiently. We do it by building alongside your teams, documenting what is actually happening, and closing the gap between that and the goal.',
    relatedCaseStudies: ['mizon', 'body-revival'],
    capabilities: [
      {
        eyebrow: 'From plan to progress',
        title: 'Strategy Execution',
        description:
          'We close the gap between the strategy on paper and the work your teams actually do. Initiatives get single owners, quarterly milestones and a review cadence, so progress is visible every month rather than at the next offsite.',
        image: '/images/2017-12_bezos-chess-300x200.jpg',
      },
      {
        eyebrow: 'Margin, line by line',
        title: 'Profitability',
        description:
          'We rebuild your P&L bottom-up, by SKU, channel and customer, to show where money is genuinely made and quietly lost. Then we fix the mix, the cost-to-serve and the working capital behind it.',
        image: '/images/chart-content-flow-chart-900108-300x211.jpg',
      },
      {
        eyebrow: 'Price with evidence',
        title: 'Pricing Optimisation',
        description:
          'Pricing architecture, trade terms and discount governance, set against what customers will actually pay. We close the leaks in net realisation and give your commercial team rules they can hold in a negotiation.',
        image: '/images/pexels-pixabay-355948-300x182.jpg',
      },
      {
        eyebrow: 'Fix the engine first',
        title: 'Operations Excellence',
        description:
          'Plan-to-produce, source-to-pay and order-to-cash, mapped and re-cut around service levels that matter. We remove the handoffs, stock and rework that no one owns, and leave the operating rhythm that keeps them out.',
        image: '/images/process-mapping-tiltshiftbrighter-300x192.jpg',
      },
      {
        eyebrow: 'Own well, run well',
        title: 'Family Business Management',
        description:
          'We separate ownership from management and write the unwritten rules: governance, boards, succession and the family constitution. The business gets a professional spine without losing what made it work.',
        image: '/images/cardboard-communication-connecting-1246743-300x200.jpg',
      },
      {
        eyebrow: 'Automate the busywork',
        title: 'AI & Digitisation',
        description:
          'We pick the handful of use cases with a real payback: demand forecasting, sales-force effectiveness, finance close, customer service. Then we ship them. Data foundations and adoption are part of the scope, not a later phase.',
        image: '/images/leading-ai-transformation.webp',
      },
    ],
  },
  {
    slug: 'go-to-market',
    number: '02',
    title: 'Go-to-Market',
    eyebrow: 'REACH, THEN DEPTH',
    cardSummary:
      'We build the route to market, the terms behind it, and the rules that stop your channels eating each other.',
    intro:
      'India is not one market and it is not one channel. General trade, modern trade, e-commerce, quick commerce, D2C, institutional sales, HoReCa and exports each reward a different economics and a different sales motion. We design and open doors to the right route-to-market for you.',
    relatedCaseStudies: ['mizon', 'justwalkindia'],
    hasChannelGrid: true,
    capabilities: [
      {
        eyebrow: 'Every route to market',
        title: 'Omni-channel Distribution',
        description:
          'General trade, modern trade, e-commerce and quick commerce, designed as one system rather than four competing ones. We set the channel roles, assortment, margin ladders and conflict rules, then build the distributor and field network to serve them.',
        image: '/images/pexels-ricardo-esquivel-1720080-scaled-1-1024x684.jpg',
      },
      {
        eyebrow: 'Own the customer',
        title: 'D2C',
        description:
          'A direct business that earns its place: assortment and pricing that do not cannibalise trade, a contribution-margin model that survives paid acquisition, and retention built on repeat rate, not discount.',
        image: '/images/pexels-alexas-fotos-22777842-scaled-1-300x200.jpg',
      },
      {
        eyebrow: 'Volume with terms',
        title: 'Institutional',
        description:
          'Corporates, government and large formats, approached with a proper key-account motion. Qualification, tendering, contracting and service recovery, so volume arrives without wrecking your terms.',
        image: '/images/pexels-scottwebb-1544944-1024x683.jpg',
      },
      {
        eyebrow: 'Hotels, restaurants, cafés',
        title: 'HoReCa',
        description:
          'Pack formats, chef-led selling, distributor economics and the fill rates that keep food-service accounts stocked. We build the specialist coverage this channel needs instead of asking the retail team to carry it.',
        image: '/images/pexels-nurseryart-346707-300x200.jpg',
      },
      {
        eyebrow: 'Sell beyond India',
        title: 'Exports',
        description:
          'Country prioritisation, importer and distributor selection, landed-cost modelling and label compliance. We get the first shipments moving and then build the local demand that makes repeat orders predictable.',
        image: '/images/pexels-chris-peeters-12801-300x200.jpg',
      },
    ],
  },
  {
    slug: 'cross-border-trade',
    number: '03',
    title: 'Cross-Border Trade',
    eyebrow: 'BEYOND THE HOME MARKET',
    cardSummary:
      'Getting one order abroad is not the hard part, so we build the market, the partners and the terms that make the second one arrive.',
    intro:
      'We open the market, find the right partners, help you navigate the terms and clear the path through certification, documentation and compliance, helping you expand your footprint globally.',
    relatedCaseStudies: [],
    capabilities: [
      {
        eyebrow: 'Where to play abroad',
        title: 'New Market Expansion',
        description:
          'We screen markets on demand, tariffs, regulation and competitive whitespace, then choose the entry mode that fits your risk appetite: importer, joint venture or subsidiary. Entity, DGFT and incentive work included.',
        image: '/images/ethan-sykes-iISyBKOT2D0-unsplash-scaled-1-1024x711.jpg',
      },
      {
        eyebrow: 'Meetings that convert',
        title: 'Trade Missions Abroad',
        description:
          'Curated delegations built around a shortlist of qualified buyers, distributors and officials, not a conference badge. We handle the brief, the meetings and the follow-through that turns a trip into a pipeline.',
        image: '/images/abendstimmung-ball-shaped-clouds-220429-300x200.jpg',
      },
      {
        eyebrow: 'Partners, properly structured',
        title: 'Strategic Alliances',
        description:
          'Joint ventures, licensing, contract manufacturing and distribution tie-ups, from partner search and due diligence through term sheet. We structure the economics and the governance so the alliance still works in year three.',
        image: '/images/pexels-george-lebada-567540-scaled-1-300x223.jpg',
      },
    ],
  },
  {
    slug: 'venture-build',
    number: '04',
    title: 'Venture Build',
    eyebrow: 'BUILT, NOT ADVISED',
    cardSummary:
      'We take a venture from zero to its first real revenue, building the brand, the operations and the channel alongside you.',
    intro:
      'We build new businesses with founders, from scrubbing the vision to the first real revenue. We work inside on the thesis, the brand, the operations and the profitability, and we unlock access to our distribution network.',
    relatedCaseStudies: ['green-shoots', 'applyz', 'tyga'],
    capabilities: [
      {
        eyebrow: 'A brand with a spine',
        title: 'Brand Building',
        description:
          'Positioning, naming, identity and the messaging that holds up on a shelf and on a feed. We define the category you intend to own before a rupee goes into performance marketing.',
        image: '/images/pexels-pixabay-262488-300x225.jpg',
      },
      {
        eyebrow: 'Ship the first version',
        title: 'Tech & Operations',
        description:
          'Product scope, stack choices, vendor and co-manufacturer selection, and the supply chain behind them. We stand up an operation that can take real orders, then keep it simple enough to change.',
        image:
          '/images/noh3artanthony_a_toolbox_made_of_digital_code_photoreal_vibrant_0e852873-f616-46c5-ac0e-5222eb854861-226x300.webp',
      },
      {
        eyebrow: 'First thousand customers',
        title: 'Channel Strategy',
        description:
          'Which channel earns the founding bet, whether marketplace, quick commerce, own site or trade, and what the unit economics have to be before you scale it. Sequenced, so you are not funding four launches at once.',
        image: '/images/image-2-300x171.png',
      },
      {
        eyebrow: 'Demand that compounds',
        title: 'Growth & Community',
        description:
          'Acquisition, retention and referral run as one loop, with cohort economics in the open. Creators, communities and owned channels do the work that paid media cannot keep doing forever.',
        image: '/images/methodology/aubrey-odom-T1L9Q5g7eIQ-unsplash-scaled-1-1024x686.jpg',
      },
      {
        eyebrow: 'Capital on your terms',
        title: 'Fundraising',
        description:
          'Narrative, model and data room built to survive diligence, and a targeted investor list rather than a mass mailer. We prepare the round, run the process and sit with you through term-sheet negotiation.',
        image: '/images/ai-strategy-toolkit.webp',
      },
    ],
  },
  {
    slug: 'mergers-and-acquisitions',
    number: '05',
    title: 'Mergers and Acquisitions',
    eyebrow: 'VALUE AFTER THE DEAL',
    cardSummary:
      'A deal only creates value when two teams start operating as one, and that is where we stay.',
    intro:
      'A deal only creates value when two teams start operating as one. We bring the two sides together, settle the priorities, the reporting and the way decisions get made, and stay until the combined business is running on one rhythm.',
    relatedCaseStudies: [],
    capabilities: [
      {
        eyebrow: 'Know what you are buying',
        title: 'Target Screening & Due Diligence',
        description:
          'A thesis first, then a screened long list and a shortlist worth meeting. Commercial, operational and cultural diligence run together, so the risks that break deals surface before signing, not after.',
        image: '/images/nick-page-iXkT6oy2X7k-unsplash-300x200.jpeg',
      },
      {
        eyebrow: 'Price and protect',
        title: 'Valuation & Deal Structuring',
        description:
          'Valuation built on a defensible operating case, with synergies separated into what is real and what is hope. We structure consideration, earn-outs and covenants so the price you pay matches the value you get.',
        image: '/images/pexels-pixabay-260321-1024x682.jpg',
      },
      {
        eyebrow: 'Day one to year one',
        title: 'Post-Merger Integration',
        description:
          'An integration management office from day one: an owner for every workstream, a value-capture tracker, and a target operating model that says who decides what. The customers, the key people and the synergy case stay intact while two organisations become one.',
        image: '/images/methodology/spacex-OHOU-5UVIYQ-unsplash-823x1024.jpeg',
      },
    ],
  },
];

