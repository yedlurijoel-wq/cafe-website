import { MenuItem, Order, Reservation, User, DailySalesData, CategorySalesData } from '../types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-1',
    name: 'Signature Cappuccino',
    category: 'Coffee',
    description: 'Double shot of dark roast espresso topped with silky steamed milk and fine foam art.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 45,
    isAvailable: true,
    rating: 4.9,
    reviewsCount: 128,
    calories: 140,
    ingredients: ['Espresso', 'Whole Milk', 'Cocoa Dust'],
    dietType: 'coffee',
    isPopular: true,
    isSpecial: true
  },
  {
    id: 'item-2',
    name: 'Belgic Chocolate Truffle Cake',
    category: 'Cakes',
    description: 'Decadent multi-layered chocolate cake infused with dark Belgian truffle ganache.',
    price: 220,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 0,
    isAvailable: false, // Out of stock example
    rating: 4.8,
    reviewsCount: 94,
    calories: 380,
    ingredients: ['Belgian Dark Chocolate', 'Cocoa Powder', 'Butter', 'Cream'],
    dietType: 'veg',
    isPopular: true
  },
  {
    id: 'item-3',
    name: 'Loaded Veggie Crisp Burger',
    category: 'Burgers',
    description: 'Crispy herb patty served on a toasted brioche bun with cheddar, caramelized onions & house dip.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 20,
    isAvailable: true,
    rating: 4.7,
    reviewsCount: 86,
    calories: 450,
    ingredients: ['Potato-Herb Patty', 'Cheddar Cheese', 'Lettuce', 'Secret Sauce', 'Brioche Bun'],
    dietType: 'veg',
    isPopular: true
  },
  {
    id: 'item-4',
    name: 'Iced Caramel Macchiato',
    category: 'Coffee',
    description: 'Fresh espresso poured over cold milk, ice cubes, and handcrafted vanilla-caramel drizzle.',
    price: 210,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 30,
    isAvailable: true,
    rating: 4.9,
    reviewsCount: 142,
    calories: 220,
    ingredients: ['Espresso', 'Cold Milk', 'Caramel Drizzle', 'Vanilla Syrup'],
    dietType: 'coffee',
    isPopular: true,
    isSpecial: true
  },
  {
    id: 'item-5',
    name: 'Avocado Smash Toast',
    category: 'Sandwiches',
    description: 'Artisanal sourdough topped with seasoned smashed avocado, cherry tomatoes & feta crumble.',
    price: 240,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 15,
    isAvailable: true,
    rating: 4.6,
    reviewsCount: 65,
    calories: 310,
    ingredients: ['Hass Avocado', 'Artisanal Sourdough', 'Feta Cheese', 'Microgreens', 'Chili Flakes'],
    dietType: 'veg'
  },
  {
    id: 'item-6',
    name: 'Woodfired Margherita Pizza',
    category: 'Pizza',
    description: 'San Marzano tomato base, fresh mozzarella bocconcini, basil leaves and extra virgin olive oil.',
    price: 320,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 18,
    isAvailable: true,
    rating: 4.8,
    reviewsCount: 110,
    calories: 620,
    ingredients: ['San Marzano Tomato', 'Mozzarella Bocconcini', 'Fresh Basil', 'EVOO'],
    dietType: 'veg',
    isPopular: true
  },
  {
    id: 'item-7',
    name: 'Creamy Alfredo Penne',
    category: 'Pasta',
    description: 'Penne pasta tossed in a rich parmesan & garlic cream sauce with sautéed mushrooms.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281293?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 25,
    isAvailable: true,
    rating: 4.7,
    reviewsCount: 78,
    calories: 540,
    ingredients: ['Penne Pasta', 'Heavy Cream', 'Parmesan Cheese', 'Garlic', 'Button Mushrooms'],
    dietType: 'veg'
  },
  {
    id: 'item-8',
    name: 'Fresh Mint Mojito',
    category: 'Cold Drinks',
    description: 'Refreshing muddled mint leaves, lime juice, brown sugar, and sparkling soda over crushed ice.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 50,
    isAvailable: true,
    rating: 4.6,
    reviewsCount: 52,
    calories: 110,
    ingredients: ['Fresh Mint', 'Lime Juice', 'Soda', 'Cane Sugar'],
    dietType: 'drink'
  },
  {
    id: 'item-9',
    name: 'Classic Tiramisu',
    category: 'Desserts',
    description: 'Italian dessert with coffee-soaked ladyfingers and whipped mascarpone cream dusted with cocoa.',
    price: 230,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 0,
    isAvailable: false, // Out of stock example
    rating: 4.9,
    reviewsCount: 88,
    calories: 340,
    ingredients: ['Mascarpone Cheese', 'Espresso', 'Savoiardi', 'Cocoa Powder'],
    dietType: 'veg'
  },
  {
    id: 'item-10',
    name: 'Artisanal Masala Chai',
    category: 'Tea',
    description: 'Traditional Assam black tea brewed with fresh cardamom, ginger, cloves, and whole milk.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 60,
    isAvailable: true,
    rating: 4.9,
    reviewsCount: 165,
    calories: 120,
    ingredients: ['Assam Tea', 'Fresh Ginger', 'Cardamom', 'Milk', 'Spices'],
    dietType: 'veg',
    isSpecial: true
  },
  {
    id: 'item-11',
    name: 'Matcha Green Tea Latte',
    category: 'Tea',
    description: 'Ceremonial grade Japanese Uji matcha whisked with warm steamed oat milk.',
    price: 220,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 22,
    isAvailable: true,
    rating: 4.7,
    reviewsCount: 43,
    calories: 160,
    ingredients: ['Japanese Uji Matcha', 'Oat Milk', 'Agave Syrup'],
    dietType: 'vegan'
  },
  {
    id: 'item-12',
    name: 'Paneer Tikka Club Sandwich',
    category: 'Sandwiches',
    description: 'Triple-decker toasted bread filled with tandoori paneer, crunchy veggies & mint chutney.',
    price: 190,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    stockQuantity: 14,
    isAvailable: true,
    rating: 4.6,
    reviewsCount: 71,
    calories: 420,
    ingredients: ['Cottage Cheese', 'Mint Mayo', 'Capsicum', 'Toasted Bread'],
    dietType: 'veg'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-9821',
    customerName: 'Aarav Sharma',
    customerPhone: '+91 98765 43210',
    customerEmail: 'aarav.sharma@example.com',
    items: [
      { item: INITIAL_MENU_ITEMS[0], quantity: 2 }, // Cappuccino
      { item: INITIAL_MENU_ITEMS[2], quantity: 1 }  // Veg Burger
    ],
    subtotal: 520,
    tax: 26,
    totalPrice: 546,
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    orderStatus: 'preparing',
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
    notes: 'Less sugar in cappuccino please.'
  },
  {
    id: 'ORD-9820',
    customerName: 'Priya Patel',
    customerPhone: '+91 98123 76543',
    customerEmail: 'priya.patel@example.com',
    items: [
      { item: INITIAL_MENU_ITEMS[3], quantity: 1 }, // Iced Caramel Macchiato
      { item: INITIAL_MENU_ITEMS[5], quantity: 1 }  // Margherita Pizza
    ],
    subtotal: 530,
    tax: 26.5,
    totalPrice: 556.5,
    paymentMethod: 'card',
    paymentStatus: 'paid',
    orderStatus: 'ready',
    createdAt: new Date(Date.now() - 45 * 60000).toISOString()
  },
  {
    id: 'ORD-9819',
    customerName: 'Rohan Verma',
    customerPhone: '+91 99887 11223',
    customerEmail: 'rohan.v@example.com',
    items: [
      { item: INITIAL_MENU_ITEMS[9], quantity: 2 }, // Masala Chai
      { item: INITIAL_MENU_ITEMS[4], quantity: 1 }  // Avocado Toast
    ],
    subtotal: 480,
    tax: 24,
    totalPrice: 504,
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    orderStatus: 'completed',
    createdAt: new Date(Date.now() - 120 * 60000).toISOString()
  }
];

export const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: 'RES-401',
    customerName: 'Ananya Gupta',
    customerPhone: '+91 97112 33445',
    customerEmail: 'ananya.g@example.com',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    time: '19:30',
    guests: 4,
    seatingPreference: 'Rooftop',
    specialRequests: 'Anniversary celebration. Quiet table preferred.',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 'RES-402',
    customerName: 'Vikram Malhotra',
    customerPhone: '+91 98234 56789',
    customerEmail: 'vikram.m@example.com',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '20:00',
    guests: 2,
    seatingPreference: 'Window Side',
    status: 'pending',
    createdAt: new Date(Date.now() - 1800000).toISOString()
  }
];

export const MOCK_USERS: User[] = [
  {
    id: 'usr-admin',
    name: 'Cafe Manager (Admin)',
    email: 'admin@cafeconnect.com',
    phone: '+91 99999 00000',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'usr-customer',
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    phone: '+91 98765 43210',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80'
  }
];

export const MOCK_DAILY_SALES: DailySalesData[] = [
  { day: 'Mon', sales: 14200, orders: 38 },
  { day: 'Tue', sales: 16800, orders: 44 },
  { day: 'Wed', sales: 15400, orders: 40 },
  { day: 'Thu', sales: 19100, orders: 52 },
  { day: 'Fri', sales: 24600, orders: 68 },
  { day: 'Sat', sales: 32800, orders: 92 },
  { day: 'Sun', sales: 29400, orders: 84 }
];

export const MOCK_CATEGORY_SALES: CategorySalesData[] = [
  { category: 'Coffee', orders: 210, revenue: 42000 },
  { category: 'Burgers', orders: 135, revenue: 21600 },
  { category: 'Pizza', orders: 98, revenue: 31360 },
  { category: 'Cakes & Desserts', orders: 120, revenue: 26400 },
  { category: 'Cold Drinks', orders: 145, revenue: 21750 },
  { category: 'Sandwiches', orders: 110, revenue: 22000 }
];
