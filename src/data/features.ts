import { Heart, Leaf, MessageCircle, RotateCcw, ShieldCheck, Truck, type LucideIcon } from 'lucide-react';

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const features: Feature[] = [
  {
    id: 1,
    title: 'Short, Considered Range',
    description: 'We stock a small number of things we would happily use at home, instead of forty versions of each.',
    icon: Leaf,
  },
  {
    id: 2,
    title: 'Fast Dubai Delivery',
    description: 'Same-day or next-day delivery across Dubai, with live tracking and chilled transport where it matters.',
    icon: Truck,
  },
  {
    id: 3,
    title: 'Clear Labels',
    description: 'Ingredients, scents and sizes are printed in plain language, so you know what you are buying.',
    icon: ShieldCheck,
  },
  {
    id: 4,
    title: 'Made for Households',
    description: 'Practical sizes and everyday prices that work for one person or a full family table.',
    icon: Heart,
  },
  {
    id: 5,
    title: 'Easy Returns',
    description: 'Something not right? Tell us and we will replace it or refund it without a long back-and-forth.',
    icon: RotateCcw,
  },
  {
    id: 6,
    title: 'Local Support',
    description: 'Talk to a person in Arabic or English, seven days a week during UAE business hours.',
    icon: MessageCircle,
  },
];
