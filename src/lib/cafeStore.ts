import { INITIAL_MENU_ITEMS, INITIAL_ORDERS, INITIAL_RESERVATIONS } from '../data/mockData';
import { MenuItem, Order, OrderStatus, Reservation } from '../types';
import { isSupabaseConfigured, supabase } from './supabase';

type MenuItemRow = {
  id: string;
  name: string;
  category: MenuItem['category'];
  description: string;
  price: number;
  image: string;
  stock_quantity: number;
  is_available: boolean;
  rating: number;
  reviews_count: number;
  calories: number;
  ingredients: string[];
  diet_type: MenuItem['dietType'];
  is_popular: boolean;
  is_special: boolean;
};

type OrderRow = {
  id: string;
  user_id: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  address: string | null;
  items: Order['items'];
  subtotal: number;
  tax: number;
  total_price: number;
  payment_method: Order['paymentMethod'];
  payment_status: Order['paymentStatus'];
  order_status: OrderStatus;
  created_at: string;
  notes: string | null;
};

type ReservationRow = {
  id: string;
  user_id: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  date: string;
  time: string;
  guests: number;
  seating_preference: Reservation['seatingPreference'];
  special_requests: string | null;
  status: Reservation['status'];
  created_at: string;
};

const mapMenuItemToRow = (item: MenuItem): MenuItemRow => ({
  id: item.id,
  name: item.name,
  category: item.category,
  description: item.description,
  price: item.price,
  image: item.image,
  stock_quantity: item.stockQuantity,
  is_available: item.isAvailable,
  rating: item.rating,
  reviews_count: item.reviewsCount,
  calories: item.calories,
  ingredients: item.ingredients,
  diet_type: item.dietType,
  is_popular: Boolean(item.isPopular),
  is_special: Boolean(item.isSpecial)
});

const mapRowToMenuItem = (row: MenuItemRow): MenuItem => ({
  id: row.id,
  name: row.name,
  category: row.category,
  description: row.description,
  price: row.price,
  image: row.image,
  stockQuantity: row.stock_quantity,
  isAvailable: row.is_available,
  rating: row.rating,
  reviewsCount: row.reviews_count,
  calories: row.calories,
  ingredients: row.ingredients,
  dietType: row.diet_type,
  isPopular: row.is_popular,
  isSpecial: row.is_special
});

const mapOrderToRow = (order: Order): OrderRow => ({
  id: order.id,
  user_id: order.userId ?? null,
  customer_name: order.customerName,
  customer_phone: order.customerPhone,
  customer_email: order.customerEmail,
  address: order.address ?? null,
  items: order.items,
  subtotal: order.subtotal,
  tax: order.tax,
  total_price: order.totalPrice,
  payment_method: order.paymentMethod,
  payment_status: order.paymentStatus,
  order_status: order.orderStatus,
  created_at: order.createdAt,
  notes: order.notes ?? null
});

const mapRowToOrder = (row: OrderRow): Order => ({
  id: row.id,
  userId: row.user_id ?? undefined,
  customerName: row.customer_name,
  customerPhone: row.customer_phone,
  customerEmail: row.customer_email,
  address: row.address ?? undefined,
  items: row.items,
  subtotal: row.subtotal,
  tax: row.tax,
  totalPrice: row.total_price,
  paymentMethod: row.payment_method,
  paymentStatus: row.payment_status,
  orderStatus: row.order_status,
  createdAt: row.created_at,
  notes: row.notes ?? undefined
});

const mapReservationToRow = (reservation: Reservation): ReservationRow => ({
  id: reservation.id,
  user_id: reservation.userId ?? null,
  customer_name: reservation.customerName,
  customer_phone: reservation.customerPhone,
  customer_email: reservation.customerEmail,
  date: reservation.date,
  time: reservation.time,
  guests: reservation.guests,
  seating_preference: reservation.seatingPreference,
  special_requests: reservation.specialRequests ?? null,
  status: reservation.status,
  created_at: reservation.createdAt
});

const mapRowToReservation = (row: ReservationRow): Reservation => ({
  id: row.id,
  userId: row.user_id ?? undefined,
  customerName: row.customer_name,
  customerPhone: row.customer_phone,
  customerEmail: row.customer_email,
  date: row.date,
  time: row.time,
  guests: row.guests,
  seatingPreference: row.seating_preference,
  specialRequests: row.special_requests ?? undefined,
  status: row.status,
  createdAt: row.created_at
});

const menuSelect = `
  id,
  name,
  category,
  description,
  price,
  image,
  stock_quantity,
  is_available,
  rating,
  reviews_count,
  calories,
  ingredients,
  diet_type,
  is_popular,
  is_special
`;

const orderSelect = `
  id,
  user_id,
  customer_name,
  customer_phone,
  customer_email,
  address,
  items,
  subtotal,
  tax,
  total_price,
  payment_method,
  payment_status,
  order_status,
  created_at,
  notes
`;

const reservationSelect = `
  id,
  user_id,
  customer_name,
  customer_phone,
  customer_email,
  date,
  time,
  guests,
  seating_preference,
  special_requests,
  status,
  created_at
`;

const ensureSupabase = () => {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.');
  }
  return supabase;
};

const seedIfEmpty = async () => {
  const client = ensureSupabase();

  const [{ count: menuCount, error: menuError }, { count: orderCount, error: orderError }, { count: reservationCount, error: reservationError }] = await Promise.all([
    client.from('menu_items').select('*', { count: 'exact', head: true }),
    client.from('orders').select('*', { count: 'exact', head: true }),
    client.from('reservations').select('*', { count: 'exact', head: true })
  ]);

  if (menuError || orderError || reservationError) {
    throw menuError || orderError || reservationError;
  }

  const tasks: Promise<unknown>[] = [];

  if (!menuCount) {
    tasks.push(client.from('menu_items').insert(INITIAL_MENU_ITEMS.map(mapMenuItemToRow)));
  }

  if (!orderCount) {
    tasks.push(client.from('orders').insert(INITIAL_ORDERS.map(mapOrderToRow)));
  }

  if (!reservationCount) {
    tasks.push(client.from('reservations').insert(INITIAL_RESERVATIONS.map(mapReservationToRow)));
  }

  if (tasks.length > 0) {
    const results = await Promise.all(tasks);
    for (const result of results) {
      const error = (result as { error?: { message: string } }).error;
      if (error) {
        throw error;
      }
    }
  }
};

export const loadCafeData = async () => {
  if (!isSupabaseConfigured) {
    return {
      menuItems: INITIAL_MENU_ITEMS,
      orders: INITIAL_ORDERS,
      reservations: INITIAL_RESERVATIONS,
      source: 'fallback' as const
    };
  }

  await seedIfEmpty();
  const client = ensureSupabase();

  const [menuResult, orderResult, reservationResult] = await Promise.all([
    client.from('menu_items').select(menuSelect).order('name'),
    client.from('orders').select(orderSelect).order('created_at', { ascending: false }),
    client.from('reservations').select(reservationSelect).order('created_at', { ascending: false })
  ]);

  if (menuResult.error || orderResult.error || reservationResult.error) {
    throw menuResult.error || orderResult.error || reservationResult.error;
  }

  return {
    menuItems: (menuResult.data as MenuItemRow[]).map(mapRowToMenuItem),
    orders: (orderResult.data as OrderRow[]).map(mapRowToOrder),
    reservations: (reservationResult.data as ReservationRow[]).map(mapRowToReservation),
    source: 'supabase' as const
  };
};

export const createMenuItem = async (item: MenuItem) => {
  const client = ensureSupabase();
  const result = await client.from('menu_items').insert(mapMenuItemToRow(item)).select(menuSelect).single();
  if (result.error) {
    throw result.error;
  }
  return mapRowToMenuItem(result.data as MenuItemRow);
};

export const saveMenuItem = async (item: MenuItem) => {
  const client = ensureSupabase();
  const result = await client
    .from('menu_items')
    .update(mapMenuItemToRow(item))
    .eq('id', item.id)
    .select(menuSelect)
    .single();

  if (result.error) {
    throw result.error;
  }

  return mapRowToMenuItem(result.data as MenuItemRow);
};

export const removeMenuItem = async (itemId: string) => {
  const client = ensureSupabase();
  const result = await client.from('menu_items').delete().eq('id', itemId);
  if (result.error) {
    throw result.error;
  }
};

export const createOrderRecord = async (order: Order) => {
  const client = ensureSupabase();
  const result = await client.from('orders').insert(mapOrderToRow(order)).select(orderSelect).single();
  if (result.error) {
    throw result.error;
  }
  return mapRowToOrder(result.data as OrderRow);
};

export const updateOrderRecordStatus = async (orderId: string, status: OrderStatus) => {
  const client = ensureSupabase();
  const result = await client
    .from('orders')
    .update({ order_status: status })
    .eq('id', orderId)
    .select(orderSelect)
    .single();

  if (result.error) {
    throw result.error;
  }

  return mapRowToOrder(result.data as OrderRow);
};

export const createReservationRecord = async (reservation: Reservation) => {
  const client = ensureSupabase();
  const result = await client
    .from('reservations')
    .insert(mapReservationToRow(reservation))
    .select(reservationSelect)
    .single();

  if (result.error) {
    throw result.error;
  }

  return mapRowToReservation(result.data as ReservationRow);
};

export const updateReservationRecordStatus = async (reservationId: string, status: Reservation['status']) => {
  const client = ensureSupabase();
  const result = await client
    .from('reservations')
    .update({ status })
    .eq('id', reservationId)
    .select(reservationSelect)
    .single();

  if (result.error) {
    throw result.error;
  }

  return mapRowToReservation(result.data as ReservationRow);
};
