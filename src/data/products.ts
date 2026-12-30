export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  details: string[];
  image: string;
  price: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Ember Corn Crunch (90 g)',
    category: 'Snacks',
    description: 'Crunchy corn sticks with a slow-building chilli heat and a squeeze of lime.',
    details: ['Oven baked, not fried', 'Medium-hot', 'Suitable for vegetarians'],
    image: '/images/ember-corn-crunch.svg',
    price: 'AED 6.00',
  },
  {
    id: 2,
    name: 'Sea Salt & Vinegar Crisps (120 g)',
    category: 'Snacks',
    description: 'Thick-cut potato crisps with flaky sea salt and a sharp malt vinegar finish.',
    details: ['Three simple ingredients', 'Sharing-size bag', 'Suitable for vegans'],
    image: '/images/sea-salt-crisps.svg',
    price: 'AED 4.50',
  },
  {
    id: 3,
    name: 'Soft White Sliced Loaf (400 g)',
    category: 'Bakery',
    description: 'A soft, even crumb for sandwiches, toast and quick weekday breakfasts.',
    details: ['Baked the day it ships', 'Medium slices', 'Freezes well'],
    image: '/images/soft-white-loaf.svg',
    price: 'AED 3.50',
  },
  {
    id: 4,
    name: 'Cedar & Sage Hand Wash (500 ml)',
    category: 'Bath',
    description: 'A gentle daily hand wash with a warm, woody scent that never lingers too long.',
    details: ['Gentle enough for daily use', 'Refillable pump bottle', 'Cedar and sage scent'],
    image: '/images/cedar-sage-hand-wash.svg',
    price: 'AED 22.00',
  },
  {
    id: 5,
    name: 'Mint Shampoo (400 ml)',
    category: 'Bath',
    description: 'A cooling mint shampoo that rinses clean and leaves hair light.',
    details: ['For all hair types', 'Rinses clean in seconds', 'Fresh mint scent'],
    image: '/images/mint-shampoo.svg',
    price: 'AED 26.00',
  },
  {
    id: 6,
    name: 'Citrus Kitchen Spray (750 ml)',
    category: 'Home Care',
    description: 'Cuts through grease on hobs, counters and sinks without leaving streaks.',
    details: ['For hobs, counters and sinks', 'Streak-free finish', 'Orange and lime scent'],
    image: '/images/citrus-kitchen-spray.svg',
    price: 'AED 18.00',
  },
];
