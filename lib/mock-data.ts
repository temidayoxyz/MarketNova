export type Role = 'customer' | 'vendor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Vendor {
  id: string;
  userId: string;
  storeName: string;
  description: string;
  logo: string;
  rating: number;
  joinedAt: string;
}

export interface Product {
  id: string;
  vendorId: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  rating: number;
  reviewsCount: number;
  inventory: number;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  items: { productId: string; quantity: number; price: number; vendorId: string }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  shippingAddress: string;
}

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alice Customer', email: 'alice@example.com', role: 'customer' },
  { id: 'u2', name: 'Bob Vendor', email: 'bob@example.com', role: 'vendor' },
  { id: 'u3', name: 'Charlie Vendor', email: 'charlie@example.com', role: 'vendor' },
  { id: 'u4', name: 'Admin User', email: 'admin@example.com', role: 'admin' },
];

export const MOCK_VENDORS: Vendor[] = [
  {
    id: 'v1',
    userId: 'u2',
    storeName: 'TechHaven',
    description: 'Premium electronics and gadgets for the modern professional.',
    logo: 'https://picsum.photos/seed/techhaven/200/200',
    rating: 4.8,
    joinedAt: '2023-01-15T00:00:00Z',
  },
  {
    id: 'v2',
    userId: 'u3',
    storeName: 'LuxeLiving',
    description: 'Curated home decor and furniture to elevate your space.',
    logo: 'https://picsum.photos/seed/luxeliving/200/200',
    rating: 4.9,
    joinedAt: '2023-03-22T00:00:00Z',
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    vendorId: 'v1',
    name: 'Quantum Noise-Cancelling Headphones',
    description: 'Experience pure silence with our industry-leading active noise cancellation. Features 40-hour battery life and premium comfort.',
    price: 299.99,
    images: ['https://picsum.photos/seed/headphones1/800/800', 'https://picsum.photos/seed/headphones2/800/800'],
    category: 'Electronics',
    rating: 4.8,
    reviewsCount: 124,
    inventory: 50,
    createdAt: '2023-10-01T00:00:00Z',
  },
  {
    id: 'p2',
    vendorId: 'v1',
    name: 'Nova Smartwatch Pro',
    description: 'Track your fitness, receive notifications, and look stylish with the Nova Smartwatch Pro. Water-resistant up to 50m.',
    price: 199.50,
    images: ['https://picsum.photos/seed/smartwatch/800/800'],
    category: 'Electronics',
    rating: 4.6,
    reviewsCount: 89,
    inventory: 30,
    createdAt: '2023-10-05T00:00:00Z',
  },
  {
    id: 'p3',
    vendorId: 'v2',
    name: 'Minimalist Ceramic Vase',
    description: 'A beautiful, hand-crafted ceramic vase that adds a touch of elegance to any room. Perfect for dried flowers or as a standalone piece.',
    price: 45.00,
    images: ['https://picsum.photos/seed/vase/800/800'],
    category: 'Home',
    rating: 4.9,
    reviewsCount: 42,
    inventory: 100,
    createdAt: '2023-11-12T00:00:00Z',
  },
  {
    id: 'p4',
    vendorId: 'v2',
    name: 'Velvet Accent Chair',
    description: 'Luxurious velvet accent chair with gold-finished legs. Available in emerald green, navy blue, and blush pink.',
    price: 349.00,
    images: ['https://picsum.photos/seed/chair/800/800'],
    category: 'Furniture',
    rating: 4.7,
    reviewsCount: 15,
    inventory: 10,
    createdAt: '2023-11-20T00:00:00Z',
  },
  {
    id: 'p5',
    vendorId: 'v1',
    name: 'Ultra-Slim 4K Monitor',
    description: '27-inch 4K UHD monitor with ultra-slim bezels and true-to-life colors. Perfect for creatives and professionals.',
    price: 450.00,
    images: ['https://picsum.photos/seed/monitor/800/800'],
    category: 'Electronics',
    rating: 4.5,
    reviewsCount: 56,
    inventory: 20,
    createdAt: '2023-12-01T00:00:00Z',
  },
  {
    id: 'p6',
    vendorId: 'v2',
    name: 'Organic Cotton Throw Blanket',
    description: 'Soft, breathable, and sustainably sourced organic cotton throw blanket. Perfect for cozy evenings.',
    price: 65.00,
    images: ['https://picsum.photos/seed/blanket/800/800'],
    category: 'Home',
    rating: 4.9,
    reviewsCount: 210,
    inventory: 150,
    createdAt: '2023-12-10T00:00:00Z',
  }
];

export const CATEGORIES = ['All', 'Electronics', 'Home', 'Furniture', 'Clothing', 'Beauty', 'Sports'];
