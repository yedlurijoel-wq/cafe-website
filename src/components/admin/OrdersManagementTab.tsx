import React, { useState } from 'react';
import { useCafe } from '../../context/CafeContext';
import { OrderStatus } from '../../types';
import { 
  Clock, 
  ChefHat, 
  UtensilsCrossed, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Search,
  ShoppingBag,
  User,
  Phone,
  CreditCard,
  Banknote,
  QrCode
} from 'lucide-react';

export const OrdersManagementTab: React.FC = () => {
  const { orders, updateOrderStatus } = useCafe();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const statusOptions: { id: string; label: string; color: string }[] = [
    { id: 'all', label: 'All Orders', color: '' },
    { id: 'pending', label: 'Pending', color: 'text-amber-600' },
    { id: 'preparing', label: 'Preparing', color: 'text-blue-600' },
    { id: 'ready', label: 'Ready', color: 'text-emerald-600' },
    { id: 'completed', label: 'Completed', color: 'text-gray-600' },
    { id: 'cancelled', label: 'Cancelled', color: 'text-rose-600' },
  ];

  const filteredOrders = orders.filter(order => {
    if (statusFilter !== 'all' && order.orderStatus !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        order.id.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.customerPhone.includes(q)
      );
    }
    return true;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return (
          <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 text-xs font-bold flex items-center gap-1 w-fit">
            <Clock className="w-3.5 h-3.5" /> Pending
          </span>
        );
      case 'preparing':
        return (
          <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30 text-xs font-bold flex items-center gap-1 w-fit">
            <ChefHat className="w-3.5 h-3.5" /> Preparing
          </span>
        );
      case 'ready':
        return (
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-1 w-fit">
            <UtensilsCrossed className="w-3.5 h-3.5" /> Ready
          </span>
        );
      case 'completed':
        return (
          <span className="px-3 py-1 rounded-full bg-gray-500/10 text-gray-600 dark:text-gray-400 border border-gray-500/30 text-xs font-bold flex items-center gap-1 w-fit">
            <CheckCircle2 className="w-3.5 h-3.5" /> Completed
          </span>
        );
      case 'cancelled':
        return (
          <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 text-xs font-bold flex items-center gap-1 w-fit">
            <XCircle className="w-3.5 h-3.5" /> Cancelled
          </span>
        );
    }
  };

  const getNextStatus = (current: OrderStatus): OrderStatus | null => {
    switch (current) {
      case 'pending': return 'preparing';
      case 'preparing': return 'ready';
      case 'ready': return 'completed';
      default: return null;
    }
  };

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'upi': return <QrCode className="w-3.5 h-3.5" />;
      case 'card': return <CreditCard className="w-3.5 h-3.5" />;
      case 'cod': return <Banknote className="w-3.5 h-3.5" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-espresso-900 p-5 rounded-3xl border border-cafe-200 dark:border-espresso-800 shadow-md">

        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-espresso-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search order ID, customer name..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-cafe-50 dark:bg-espresso-950 text-sm text-espresso-900 dark:text-white border border-cafe-200 dark:border-espresso-800 focus:outline-none focus:ring-2 focus:ring-cafe-500"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {statusOptions.map(opt => (
            <button
              key={opt.id}
              onClick={() => setStatusFilter(opt.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                statusFilter === opt.id
                  ? 'bg-espresso-900 dark:bg-white text-white dark:text-espresso-950 border-transparent shadow'
                  : 'bg-cafe-50 dark:bg-espresso-950 text-espresso-700 dark:text-cafe-300 border-cafe-200 dark:border-espresso-800 hover:bg-cafe-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders counter */}
      <div className="text-xs text-espresso-500 dark:text-cafe-400 px-1">
        Showing <strong>{filteredOrders.length}</strong> orders
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length > 0 ? filteredOrders.map(order => {
          const nextStatus = getNextStatus(order.orderStatus);
          return (
            <div
              key={order.id}
              className="p-5 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-4"
            >
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cafe-100 dark:bg-espresso-950 text-cafe-600 dark:text-cafe-400">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-espresso-950 dark:text-white">
                      #{order.id}
                    </h3>
                    <span className="text-[11px] text-espresso-500 dark:text-cafe-400">
                      {new Date(order.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {getStatusBadge(order.orderStatus)}

                  {nextStatus && (
                    <button
                      onClick={() => {
                        void updateOrderStatus(order.id, nextStatus);
                      }}
                      className="px-4 py-1.5 rounded-xl bg-cafe-600 text-white font-bold text-xs flex items-center gap-1 hover:bg-cafe-700 transition-colors active:scale-95"
                    >
                      <span>Move to {nextStatus.charAt(0).toUpperCase() + nextStatus.slice(1)}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {order.orderStatus !== 'cancelled' && order.orderStatus !== 'completed' && (
                    <button
                      onClick={() => {
                        void updateOrderStatus(order.id, 'cancelled');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-500 font-bold text-xs border border-rose-500/30 hover:bg-rose-500 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>

              {/* Customer Info & Payment Row */}
              <div className="flex flex-wrap gap-4 text-xs text-espresso-600 dark:text-cafe-300 pt-2 border-t border-cafe-100 dark:border-espresso-800">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-cafe-500" /> {order.customerName}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-cafe-500" /> {order.customerPhone}
                </span>
                <span className="flex items-center gap-1.5 capitalize">
                  {getPaymentIcon(order.paymentMethod)} {order.paymentMethod.toUpperCase()} •{' '}
                  <span className={order.paymentStatus === 'paid' ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
                    {order.paymentStatus === 'paid' ? '✅ Paid' : '⏳ Pending'}
                  </span>
                </span>
                {order.notes && (
                  <span className="italic text-espresso-500 dark:text-cafe-400">
                    Note: "{order.notes}"
                  </span>
                )}
              </div>

              {/* Order Items */}
              <div className="flex flex-wrap gap-3">
                {order.items.map(({ item, quantity }, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-xs"
                  >
                    <img src={item.image} alt={item.name} className="w-8 h-8 rounded-lg object-cover" />
                    <span className="font-bold text-espresso-900 dark:text-white">{quantity}x {item.name}</span>
                    <span className="text-cafe-600 dark:text-cafe-400 font-serif">₹{item.price * quantity}</span>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="flex justify-end pt-2 border-t border-cafe-100 dark:border-espresso-800">
                <span className="font-serif font-extrabold text-lg text-espresso-950 dark:text-white">
                  Total: <span className="text-cafe-600 dark:text-amberGold">₹{order.totalPrice}</span>
                </span>
              </div>

            </div>
          );
        }) : (
          <div className="text-center py-16 bg-white dark:bg-espresso-900 rounded-3xl border border-cafe-200 dark:border-espresso-800">
            <ShoppingBag className="w-12 h-12 text-cafe-300 dark:text-espresso-700 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-espresso-900 dark:text-white font-serif">No Orders Found</h3>
            <p className="text-xs text-espresso-500 dark:text-cafe-400 mt-1">Try adjusting the status filter or search query.</p>
          </div>
        )}
      </div>

    </div>
  );
};
