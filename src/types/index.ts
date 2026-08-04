export type CategoryType = 
  | 'Coffee'
  | 'Tea'
  | 'Cold Drinks'
  | 'Sandwiches'
  | 'Burgers'
  | 'Pizza'
  | 'Pasta'
  | 'Cakes'
  | 'Desserts';

export type DietType = 'veg' | 'non-veg' | 'vegan' | 'coffee' | 'drink';

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryType;
  description: string;
  price: number; // in ₹ INR
  image: string;
  stockQuantity: number;
  isAvailable: boolean;
  rating: number;
  reviewsCount: number;
  calories: number;
  ingredients: string[];
  dietType: DietType;
  isPopular?: boolean;
  isSpecial?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
export type PaymentMethod = 'upi' | 'card' | 'cod';
export type PaymentStatus = 'paid' | 'pending';

export interface Order {
  id: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  address?: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  totalPrice: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
  notes?: string;
}

export interface Reservation {
  id: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: 'Indoor' | 'Rooftop' | 'Garden' | 'Window Side';
  specialRequests?: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export type UserRole = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface DailySalesData {
  day: string;
  sales: number;
  orders: number;
}

export interface CategorySalesData {
  category: string;
  orders: number;
  revenue: number;
}
