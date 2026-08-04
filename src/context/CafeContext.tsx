import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  MenuItem, 
  CartItem, 
  Order, 
  Reservation, 
  UserRole, 
  OrderStatus, 
  PaymentMethod 
} from '../types';
import { 
  INITIAL_MENU_ITEMS, 
  INITIAL_ORDERS, 
  INITIAL_RESERVATIONS
} from '../data/mockData';
import {
  createMenuItem,
  createOrderRecord,
  createReservationRecord,
  loadCafeData,
  removeMenuItem,
  saveMenuItem,
  updateOrderRecordStatus,
  updateReservationRecordStatus
} from '../lib/cafeStore';
import { isSupabaseConfigured } from '../lib/supabase';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface CafeContextType {
  // Navigation & View State
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  
  // Modals & Drawers
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  selectedItemForModal: MenuItem | null;
  openItemModal: (item: MenuItem) => void;
  closeItemModal: () => void;
  activeOrderForTracker: Order | null;
  setActiveOrderForTracker: (order: Order | null) => void;
  
  // Data States
  menuItems: MenuItem[];
  cart: CartItem[];
  orders: Order[];
  reservations: Reservation[];
  toasts: Toast[];
  isSyncing: boolean;

  // Actions - Cart
  addToCart: (item: MenuItem, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  getCartTotal: () => { subtotal: number; tax: number; total: number; itemCount: number };

  // Actions - Menu (Admin)
  toggleStockAvailability: (itemId: string) => Promise<void>;
  updateItemStock: (itemId: string, newStock: number) => Promise<void>;
  addMenuItem: (newItem: Omit<MenuItem, 'id'>) => Promise<void>;
  updateMenuItem: (updatedItem: MenuItem) => Promise<void>;
  deleteMenuItem: (itemId: string) => Promise<void>;

  // Actions - Orders
  placeOrder: (details: { customerName: string; customerPhone: string; customerEmail: string; address?: string; paymentMethod: PaymentMethod; notes?: string }) => Promise<Order | null>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;

  // Actions - Reservations
  addReservation: (reservationData: { customerName: string; customerPhone: string; customerEmail: string; date: string; time: string; guests: number; seatingPreference: 'Indoor' | 'Rooftop' | 'Garden' | 'Window Side'; specialRequests?: string }) => Promise<Reservation | null>;
  updateReservationStatus: (reservationId: string, status: 'confirmed' | 'pending' | 'cancelled') => Promise<void>;

  // Utility
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
}

const CafeContext = createContext<CafeContextType | undefined>(undefined);

export const CafeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & UI State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [userRole, setUserRole] = useState<UserRole>('customer');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('cafe_theme') as 'light' | 'dark') || 'light';
  });

  // Drawers & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedItemForModal, setSelectedItemForModal] = useState<MenuItem | null>(null);
  const [activeOrderForTracker, setActiveOrderForTracker] = useState<Order | null>(null);

  // Data persistence
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cafe_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);

  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);

  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  // Sync theme with HTML document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('cafe_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('cafe_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    let isMounted = true;

    const syncInitialData = async () => {
      setIsSyncing(true);
      try {
        const data = await loadCafeData();
        if (!isMounted) {
          return;
        }

        setMenuItems(data.menuItems);
        setOrders(data.orders);
        setReservations(data.reservations);

        if (data.source === 'supabase') {
          showToast('Connected to Supabase successfully.', 'success');
        } else if (!isSupabaseConfigured) {
          showToast('Supabase env vars are missing. Using local sample data.', 'info');
        }
      } catch (error) {
        if (!isMounted) {
          return;
        }

        const message = error instanceof Error ? error.message : 'Failed to sync with Supabase.';
        showToast(message, 'error');
      } finally {
        if (isMounted) {
          setIsSyncing(false);
        }
      }
    };

    void syncInitialData();

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const openItemModal = (item: MenuItem) => {
    setSelectedItemForModal(item);
  };

  const closeItemModal = () => {
    setSelectedItemForModal(null);
  };

  // Cart Actions
  const addToCart = (item: MenuItem, quantity: number = 1) => {
    if (!item.isAvailable || item.stockQuantity <= 0) {
      showToast(`${item.name} is currently Out of Stock!`, 'error');
      return;
    }

    setCart(prevCart => {
      const existing = prevCart.find(c => c.item.id === item.id);
      if (existing) {
        const newQty = existing.quantity + quantity;
        if (newQty > item.stockQuantity) {
          showToast(`Only ${item.stockQuantity} items left in stock.`, 'info');
          return prevCart;
        }
        return prevCart.map(c => c.item.id === item.id ? { ...c, quantity: newQty } : c);
      }
      return [...prevCart, { item, quantity }];
    });

    showToast(`Added ${quantity}x ${item.name} to your cart!`, 'success');
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(c => c.item.id !== itemId));
    showToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (itemId: string, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(c => {
        if (c.item.id === itemId) {
          const newQty = c.quantity + delta;
          if (newQty <= 0) return null;
          if (newQty > c.item.stockQuantity) {
            showToast(`Cannot exceed stock limit (${c.item.stockQuantity})`, 'info');
            return c;
          }
          return { ...c, quantity: newQty };
        }
        return c;
      }).filter(Boolean) as CartItem[];
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    const subtotal = cart.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);
    const tax = Math.round(subtotal * 0.05); // 5% GST
    const total = subtotal + tax;
    const itemCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
    return { subtotal, tax, total, itemCount };
  };

  // Menu Admin Actions
  const toggleStockAvailability = async (itemId: string) => {
    const existingItem = menuItems.find(item => item.id === itemId);
    if (!existingItem) {
      return;
    }

    const newStatus = !existingItem.isAvailable;
    const newStock = newStatus ? (existingItem.stockQuantity > 0 ? existingItem.stockQuantity : 10) : 0;

    if (!isSupabaseConfigured) {
      setMenuItems(prev => prev.map(item => item.id === itemId ? {
        ...item,
        isAvailable: newStatus,
        stockQuantity: newStock
      } : item));
      showToast(`${existingItem.name} status set to ${newStatus ? 'Available' : 'Out of Stock'}`, newStatus ? 'success' : 'info');
      return;
    }

    try {
      setIsSyncing(true);
      const savedItem = await saveMenuItem({
        ...existingItem,
        isAvailable: newStatus,
        stockQuantity: newStock
      });

      setMenuItems(prev => prev.map(item => item.id === itemId ? savedItem : item));
      showToast(`${existingItem.name} status set to ${newStatus ? 'Available' : 'Out of Stock'}`, newStatus ? 'success' : 'info');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to update stock availability.';
      showToast(message, 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const updateItemStock = async (itemId: string, newStock: number) => {
    const existingItem = menuItems.find(item => item.id === itemId);
    if (!existingItem) {
      return;
    }

    if (!isSupabaseConfigured) {
      setMenuItems(prev => prev.map(item => item.id === itemId ? {
        ...item,
        stockQuantity: newStock,
        isAvailable: newStock > 0
      } : item));
      showToast('Stock quantity updated', 'success');
      return;
    }

    try {
      setIsSyncing(true);
      const savedItem = await saveMenuItem({
        ...existingItem,
        stockQuantity: newStock,
        isAvailable: newStock > 0
      });

      setMenuItems(prev => prev.map(item => item.id === itemId ? savedItem : item));
      showToast('Stock quantity updated', 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to update stock quantity.';
      showToast(message, 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const addMenuItem = async (newItem: Omit<MenuItem, 'id'>) => {
    const id = `item-${Date.now()}`;
    const fullItem: MenuItem = { ...newItem, id };

    if (!isSupabaseConfigured) {
      setMenuItems(prev => [fullItem, ...prev]);
      showToast(`Added "${newItem.name}" to menu!`, 'success');
      return;
    }

    try {
      setIsSyncing(true);
      const savedItem = await createMenuItem(fullItem);
      setMenuItems(prev => [savedItem, ...prev]);
      showToast(`Added "${newItem.name}" to menu!`, 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to add menu item.';
      showToast(message, 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const updateMenuItem = async (updatedItem: MenuItem) => {
    if (!isSupabaseConfigured) {
      setMenuItems(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i));
      showToast(`Updated "${updatedItem.name}"`, 'success');
      return;
    }

    try {
      setIsSyncing(true);
      const savedItem = await saveMenuItem(updatedItem);
      setMenuItems(prev => prev.map(i => i.id === updatedItem.id ? savedItem : i));
      showToast(`Updated "${updatedItem.name}"`, 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to update menu item.';
      showToast(message, 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const deleteMenuItem = async (itemId: string) => {
    if (!isSupabaseConfigured) {
      setMenuItems(prev => prev.filter(i => i.id !== itemId));
      showToast('Menu item deleted', 'info');
      return;
    }

    try {
      setIsSyncing(true);
      await removeMenuItem(itemId);
      setMenuItems(prev => prev.filter(i => i.id !== itemId));
      showToast('Menu item deleted', 'info');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to delete menu item.';
      showToast(message, 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  // Orders Actions
  const placeOrder = async (details: { customerName: string; customerPhone: string; customerEmail: string; address?: string; paymentMethod: PaymentMethod; notes?: string }): Promise<Order | null> => {
    if (cart.length === 0) {
      showToast('Your cart is empty', 'error');
      return null;
    }

    const { subtotal, tax, total } = getCartTotal();
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: orderId,
      customerName: details.customerName,
      customerPhone: details.customerPhone,
      customerEmail: details.customerEmail,
      address: details.address,
      items: [...cart],
      subtotal,
      tax,
      totalPrice: total,
      paymentMethod: details.paymentMethod,
      paymentStatus: details.paymentMethod === 'cod' ? 'pending' : 'paid',
      orderStatus: 'pending',
      createdAt: new Date().toISOString(),
      notes: details.notes
    };

    const nextMenuItems = menuItems.map(mItem => {
      const cartMatch = cart.find(c => c.item.id === mItem.id);
      if (cartMatch) {
        const remaining = Math.max(0, mItem.stockQuantity - cartMatch.quantity);
        return { ...mItem, stockQuantity: remaining, isAvailable: remaining > 0 };
      }
      return mItem;
    });

    if (!isSupabaseConfigured) {
      setMenuItems(nextMenuItems);
      setOrders(prev => [newOrder, ...prev]);
      clearCart();
      setIsCheckoutOpen(false);
      setIsCartOpen(false);
      setActiveOrderForTracker(newOrder);
      showToast(`Order ${orderId} placed successfully!`, 'success');
      return newOrder;
    }

    try {
      setIsSyncing(true);
      const savedOrder = await createOrderRecord(newOrder);

      const updatedMenuItems = await Promise.all(nextMenuItems.map(item => saveMenuItem(item)));

      setMenuItems(updatedMenuItems);
      setOrders(prev => [savedOrder, ...prev]);
      clearCart();
      setIsCheckoutOpen(false);
      setIsCartOpen(false);
      setActiveOrderForTracker(savedOrder);
      showToast(`Order ${orderId} placed successfully!`, 'success');

      return savedOrder;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to place order.';
      showToast(message, 'error');
      return null;
    } finally {
      setIsSyncing(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    if (!isSupabaseConfigured) {
      setOrders(prev => prev.map(ord => ord.id === orderId ? { ...ord, orderStatus: status } : ord));
      showToast(`Order ${orderId} updated to ${status.toUpperCase()}`, 'success');
      return;
    }

    try {
      setIsSyncing(true);
      const savedOrder = await updateOrderRecordStatus(orderId, status);
      setOrders(prev => prev.map(ord => ord.id === orderId ? savedOrder : ord));
      showToast(`Order ${orderId} updated to ${status.toUpperCase()}`, 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to update order status.';
      showToast(message, 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  // Reservation Actions
  const addReservation = async (reservationData: { customerName: string; customerPhone: string; customerEmail: string; date: string; time: string; guests: number; seatingPreference: 'Indoor' | 'Rooftop' | 'Garden' | 'Window Side'; specialRequests?: string }): Promise<Reservation | null> => {
    const resId = `RES-${Math.floor(100 + Math.random() * 900)}`;
    const newReservation: Reservation = {
      id: resId,
      ...reservationData,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    if (!isSupabaseConfigured) {
      setReservations(prev => [newReservation, ...prev]);
      showToast(`Table reserved! Reservation ID: ${resId}`, 'success');
      return newReservation;
    }

    try {
      setIsSyncing(true);
      const savedReservation = await createReservationRecord(newReservation);
      setReservations(prev => [savedReservation, ...prev]);
      showToast(`Table reserved! Reservation ID: ${resId}`, 'success');
      return savedReservation;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to reserve the table.';
      showToast(message, 'error');
      return null;
    } finally {
      setIsSyncing(false);
    }
  };

  const updateReservationStatus = async (reservationId: string, status: 'confirmed' | 'pending' | 'cancelled') => {
    if (!isSupabaseConfigured) {
      setReservations(prev => prev.map(r => r.id === reservationId ? { ...r, status } : r));
      showToast(`Reservation ${reservationId} set to ${status}`, 'info');
      return;
    }

    try {
      setIsSyncing(true);
      const savedReservation = await updateReservationRecordStatus(reservationId, status);
      setReservations(prev => prev.map(r => r.id === reservationId ? savedReservation : r));
      showToast(`Reservation ${reservationId} set to ${status}`, 'info');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to update reservation status.';
      showToast(message, 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <CafeContext.Provider value={{
      activeTab,
      setActiveTab,
      userRole,
      setUserRole,
      theme,
      toggleTheme,
      isCartOpen,
      setIsCartOpen,
      isCheckoutOpen,
      setIsCheckoutOpen,
      selectedItemForModal,
      openItemModal,
      closeItemModal,
      activeOrderForTracker,
      setActiveOrderForTracker,
      menuItems,
      cart,
      orders,
      reservations,
      toasts,
      isSyncing,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      getCartTotal,
      toggleStockAvailability,
      updateItemStock,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      placeOrder,
      updateOrderStatus,
      addReservation,
      updateReservationStatus,
      showToast,
      removeToast
    }}>
      {children}
    </CafeContext.Provider>
  );
};

export const useCafe = () => {
  const context = useContext(CafeContext);
  if (!context) {
    throw new Error('useCafe must be used within a CafeProvider');
  }
  return context;
};
