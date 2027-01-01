export const CATEGORIES = [
  'All',
  'Gift Boxes',
  'Dates & Figs',
  'Roasted Nuts',
  'Saffron & Spices',
];

export const PRODUCTS = [
  {
    id: 'grand-heritage-box',
    name: 'The Grand Heritage Box',
    subtitle: 'Signature 6-Compartment Artisanal Assortment',
    category: 'Gift Boxes',
    origin: 'Kashmir, Iran & Al-Ula',
    rating: 4.9,
    reviews: 142,
    badge: 'Bestseller',
    description:
      'Our flagship handcrafted cedar-finish keepsake box curated with Mamra almonds, Iranian pistachios, Medjool dates, Afghani figs, and saffron-dusted cashews.',
    image: `${import.meta.env.BASE_URL}images/grand-heritage-box.jpg`,
    variants: [
      { weight: '500g', price: 2450 },
      { weight: '1kg', price: 4600 },
      { weight: '1.5kg', price: 6750 },
    ],
  },
  {
    id: 'royal-medjool-saffron',
    name: 'Royal Medjool & Saffron',
    subtitle: 'Hand-Stuffed Jumbo Dates with Pistachio & Kesar',
    category: 'Dates & Figs',
    origin: 'Al-Ula & Pampore',
    rating: 4.9,
    reviews: 98,
    badge: 'Limited Harvest',
    description:
      'Velvety, caramel-rich Jumbo Medjool dates hand-pitted and filled with roasted Iranian pistachio slivers and pure Kashmiri Mongra saffron strands.',
    image: `${import.meta.env.BASE_URL}images/royal-medjool-saffron.jpg`,
    variants: [
      { weight: '250g', price: 1150 },
      { weight: '500g', price: 2150 },
      { weight: '1kg', price: 4100 },
    ],
  },
  {
    id: 'kashmiri-mamra-almonds',
    name: 'Kashmiri Mamra Almonds',
    subtitle: 'Unbleached, High-Oil Heritage Kernels',
    category: 'Roasted Nuts',
    origin: 'Pulwama, Kashmir',
    rating: 4.8,
    reviews: 164,
    badge: 'Single-Origin',
    description:
      'Sun-dried, rain-fed Kashmiri Mamra almonds prized for their natural sweetness, crisp snap, and rich essential almond oil content.',
    image: `${import.meta.env.BASE_URL}images/kashmiri-mamra-almonds.jpg`,
    variants: [
      { weight: '250g', price: 980 },
      { weight: '500g', price: 1850 },
      { weight: '1kg', price: 3550 },
    ],
  },
  {
    id: 'iranian-roasted-pistachios',
    name: 'Iranian Roasted Pistachios',
    subtitle: 'Slow-Roasted with Himalayan Pink Salt',
    category: 'Roasted Nuts',
    origin: 'Kerman, Iran',
    rating: 4.9,
    reviews: 119,
    badge: 'Artisan Roast',
    description:
      'Naturally opened Akbari pistachios slow-roasted in small copper batches with a delicate whisper of Himalayan pink salt and zero artificial oils.',
    image: `${import.meta.env.BASE_URL}images/iranian-roasted-pistachios.jpg`,
    variants: [
      { weight: '250g', price: 890 },
      { weight: '500g', price: 1690 },
      { weight: '1kg', price: 3250 },
    ],
  },
  {
    id: 'afghani-anjeer-reserve',
    name: 'Afghani Anjeer Reserve',
    subtitle: 'Sun-Cured Golden Mountain Figs',
    category: 'Dates & Figs',
    origin: 'Kandahar, Afghanistan',
    rating: 4.7,
    reviews: 84,
    badge: 'Organic',
    description:
      'Plump, honeyed mountain figs naturally sun-cured without sulfur or preservatives. Tender chew with delicate crunch from golden fig seeds.',
    image: `${import.meta.env.BASE_URL}images/afghani-anjeer-reserve.jpg`,
    variants: [
      { weight: '250g', price: 780 },
      { weight: '500g', price: 1480 },
      { weight: '1kg', price: 2850 },
    ],
  },
  {
    id: 'kashmiri-mongra-saffron',
    name: 'Kashmiri Mongra Saffron',
    subtitle: 'Grade A1 Pure Crimson Stigmas',
    category: 'Saffron & Spices',
    origin: 'Pampore, Kashmir',
    rating: 5.0,
    reviews: 76,
    badge: 'Reserve Grade',
    description:
      'Hand-harvested at dawn from Pampore’s mineral-rich karewa soil. Deep crimson threads with extraordinary crocin aroma and luminous golden infusion.',
    image: `${import.meta.env.BASE_URL}images/kashmiri-mongra-saffron.jpg`,
    variants: [
      { weight: '2g', price: 950 },
      { weight: '5g', price: 2250 },
      { weight: '10g', price: 4300 },
    ],
  },
  {
    id: 'golden-amber-assortment',
    name: 'Golden Amber Assortment',
    subtitle: 'Saffron Cashews, Pecans & Dried Apricots',
    category: 'Gift Boxes',
    origin: 'Goa, Georgia & Ladakh',
    rating: 4.8,
    reviews: 105,
    badge: 'Curated',
    description:
      'A luminous festive curation pairing W180 Goan cashews glazed in saffron, toasted pecans, and sun-dried Ladakhi apricots in a linen-wrapped box.',
    image: `${import.meta.env.BASE_URL}images/golden-amber-assortment.jpg`,
    variants: [
      { weight: '500g', price: 1950 },
      { weight: '1kg', price: 3750 },
    ],
  },
  {
    id: 'classic-corporate-hamper',
    name: 'Classic Corporate Hamper',
    subtitle: 'Bespoke Executive Gifting Edition',
    category: 'Gift Boxes',
    origin: 'Multi-Origin Reserve',
    rating: 4.9,
    reviews: 63,
    badge: 'Corporate Favorite',
    description:
      'Designed for discerning client & leadership gifting. Includes 4 glass-jarred single-origin nuts, Kashmiri saffron honey, and custom gold-foil monogramming.',
    image: `${import.meta.env.BASE_URL}images/classic-corporate-hamper.jpg`,
    variants: [
      { weight: '750g', price: 2950 },
      { weight: '1.2kg', price: 4450 },
    ],
  },
];

export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
