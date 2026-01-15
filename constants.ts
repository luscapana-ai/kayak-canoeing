import { Product, NewsArticle } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Dagger Mamba 8.1 Creek Boat',
    price: 850,
    category: 'Kayak',
    image: 'https://picsum.photos/400/300?random=1',
    description: 'Well-loved creek boat, great for class III-IV. Minor scratches on the hull but structurally sound.',
    seller: 'Alex River',
    condition: 'Used',
    rating: 4.5
  },
  {
    id: '2',
    title: 'Werner Carbon Paddle',
    price: 250,
    category: 'Paddle',
    image: 'https://picsum.photos/400/300?random=2',
    description: 'Lightweight carbon fiber bent shaft paddle. 197cm. Perfect condition.',
    seller: 'Sarah Paddles',
    condition: 'Used',
    rating: 4.8
  },
  {
    id: '3',
    title: 'Old Town Discovery 119',
    price: 600,
    category: 'Canoe',
    image: 'https://picsum.photos/400/300?random=3',
    description: 'Solo canoe, stable and easy to handle. Includes web seats.',
    seller: 'Mike Lakes',
    condition: 'Used',
    rating: 4.2
  },
  {
    id: '4',
    title: 'NRS Chinock PFD',
    price: 80,
    category: 'Gear',
    image: 'https://picsum.photos/400/300?random=4',
    description: 'Fishing PFD with plenty of pockets. Size L/XL. Used one season.',
    seller: 'Fishin Fanatic',
    condition: 'Used',
    rating: 4.0
  },
  {
    id: '5',
    title: 'Pyranha 9R II Large',
    price: 1200,
    category: 'Kayak',
    image: 'https://picsum.photos/400/300?random=5',
    description: 'Brand new, never hit the water. Changed my mind on the size.',
    seller: 'Boater Joe',
    condition: 'New',
    rating: 5.0
  }
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: '2024 Whitewater World Championships Announced',
    summary: 'The International Canoe Federation has selected the host city for the upcoming championships, promising a challenging course for athletes.',
    date: '2024-05-15',
    source: 'PaddleWorld'
  },
  {
    id: '2',
    title: 'New Eco-Friendly Resins for Kayak Manufacturing',
    summary: 'Manufacturers are shifting towards biodegradable composites to reduce the environmental impact of boat production.',
    date: '2024-05-10',
    source: 'GearJunkie'
  }
];