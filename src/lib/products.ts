import type { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
    const img = PlaceHolderImages.find(img => img.id === id);
    if (!img) {
        return { imageUrl: 'https://picsum.photos/seed/error/600/600', imageHint: 'placeholder' };
    }
    return { imageUrl: img.imageUrl, imageHint: img.imageHint };
};

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Modern Chair',
    description: 'A sleek and comfortable chair with a minimalist design, perfect for any modern living space or office. Made with sustainable materials.',
    price: 180.00,
    category: 'Furniture',
    ...findImage('modern-chair')
  },
  {
    id: '2',
    name: 'Ceramic Vase',
    description: 'A beautiful handcrafted ceramic vase. Its unique texture and earthy tones will bring a touch of natural elegance to your home.',
    price: 45.50,
    category: 'Home Decor',
    ...findImage('ceramic-vase')
  },
  {
    id: '3',
    name: 'Leather Wallet',
    description: 'A classic bifold wallet made from 100% genuine leather. Slim, durable, and designed to hold all your essentials with style.',
    price: 75.00,
    category: 'Accessories',
    ...findImage('leather-wallet')
  },
  {
    id: '4',
    name: 'Smart Watch',
    description: 'Stay connected and track your fitness goals with this feature-packed smart watch. Features a vibrant AMOLED display and long battery life.',
    price: 299.99,
    category: 'Electronics',
    ...findImage('smart-watch')
  },
  {
    id: '5',
    name: 'Wireless Headphones',
    description: 'Immerse yourself in high-fidelity audio with these noise-cancelling wireless headphones. Over 20 hours of playtime on a single charge.',
    price: 199.50,
    category: 'Electronics',
    ...findImage('wireless-headphones')
  },
  {
    id: '6',
    name: 'Minimalist Lamp',
    description: 'Illuminate your workspace with this elegant and minimalist desk lamp. Features adjustable brightness levels and a warm, eye-friendly light.',
    price: 89.00,
    category: 'Lighting',
    ...findImage('minimalist-lamp')
  },
  {
    id: '7',
    name: 'Bamboo Keyboard',
    description: 'An eco-friendly and stylish wireless keyboard crafted from natural bamboo. Offers a unique tactile typing experience.',
    price: 120.00,
    category: 'Electronics',
    ...findImage('bamboo-keyboard')
  },
  {
    id: '8',
    name: 'Insulated Travel Mug',
    description: 'Keep your drinks hot or cold for hours with this double-wall insulated stainless steel travel mug. Leak-proof and fits most cup holders.',
    price: 35.00,
    category: 'Kitchen',
    ...findImage('travel-mug')
  }
];