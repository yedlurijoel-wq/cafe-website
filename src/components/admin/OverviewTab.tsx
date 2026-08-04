import React from 'react';
import { useCafe } from '../../context/CafeContext';
import { MOCK_DAILY_SALES, MOCK_CATEGORY_SALES } from '../../data/mockData';
import { 
  ShoppingBag, 
  IndianRupee, 
  Users, 
  Utensils, 
  CalendarCheck, 
  TrendingUp,
  AlertTriangle,
  Sparkles
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  Cell 
} from 'recharts';

export const OverviewTab: React.FC = () => {
  const { menuItems, orders, reservations } = useCafe();

  // Metrics calculation
  const totalRevenue = orders.reduce((acc, curr) => acc + curr.totalPrice, 0) + 145300; // seed base + live
  const totalOrdersCount = orders.length + 372;
  const outOfStockCount = menuItems.filter(i => !i.isAvailable || i.stockQuantity <= 0).length;
  const pendingOrdersCount = orders.filter(o => o.orderStatus === 'pending' || o.orderStatus === 'preparing').length;
  const confirmedReservationsCount = reservations.filter(r => r.status === 'confirmed').length;

  const COLORS = ['#c58b4b', '#d97706', '#059669', '#3b82f6', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        
        {/* Total Revenue */}
        <div className="p-5 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-espresso-500 dark:text-cafe-400 uppercase tracking-wider">
              Total Revenue
            </span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amberGold">
              <IndianRupee className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-serif font-extrabold text-espresso-950 dark:text-white">
            ₹{totalRevenue.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
            <TrendingUp className="w-3.5 h-3.5" /> +18.4% from last week
          </div>
        </div>

        {/* Total Orders */}
        <div className="p-5 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-espresso-500 dark:text-cafe-400 uppercase tracking-wider">
              Total Orders
            </span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-serif font-extrabold text-espresso-950 dark:text-white">
            {totalOrdersCount}
          </div>
          <div className="text-[11px] font-bold text-amber-600">
            {pendingOrdersCount} orders active in kitchen
          </div>
        </div>

        {/* Total Customers */}
        <div className="p-5 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-espresso-500 dark:text-cafe-400 uppercase tracking-wider">
              Customers
            </span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-serif font-extrabold text-espresso-950 dark:text-white">
            840+
          </div>
          <div className="text-[11px] font-bold text-espresso-500 dark:text-cafe-400">
            Registered accounts
          </div>
        </div>

        {/* Menu Items */}
        <div className="p-5 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-espresso-500 dark:text-cafe-400 uppercase tracking-wider">
              Active Items
            </span>
            <div className="p-2 rounded-xl bg-cafe-500/10 text-cafe-600">
              <Utensils className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-serif font-extrabold text-espresso-950 dark:text-white">
            {menuItems.length}
          </div>
          <div className={`text-[11px] font-bold flex items-center gap-1 ${outOfStockCount > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
            {outOfStockCount > 0 ? (
              <>
                <AlertTriangle className="w-3.5 h-3.5" /> {outOfStockCount} items Out of Stock
              </>
            ) : (
              'All items in stock'
            )}
          </div>
        </div>

        {/* Reservations */}
        <div className="p-5 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-espresso-500 dark:text-cafe-400 uppercase tracking-wider">
              Reservations
            </span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
              <CalendarCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-serif font-extrabold text-espresso-950 dark:text-white">
            {reservations.length}
          </div>
          <div className="text-[11px] font-bold text-emerald-600">
            {confirmedReservationsCount} bookings confirmed
          </div>
        </div>

      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Daily Sales Chart */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold text-espresso-950 dark:text-white">
                Weekly Revenue Trend (₹)
              </h3>
              <p className="text-xs text-espresso-500 dark:text-cafe-400">
                Daily sales performance over the past week
              </p>
            </div>
            <div className="p-2 rounded-xl bg-amberGold/10 text-amberGold text-xs font-bold">
              Live Analytics
            </div>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_DAILY_SALES}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d97706" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#d97706" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="day" stroke="#918476" fontSize={12} />
                <YAxis stroke="#918476" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1917', borderColor: '#c58b4b', borderRadius: '12px', color: '#fff' }}
                  formatter={(value: any) => [`₹${value.toLocaleString()}`, 'Sales']}
                />
                <Area type="monotone" dataKey="sales" stroke="#d97706" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Bar Chart */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-espresso-950 dark:text-white">
              Sales by Category
            </h3>
            <p className="text-xs text-espresso-500 dark:text-cafe-400">
              Revenue distribution across food & drink categories
            </p>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_CATEGORY_SALES} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis type="number" stroke="#918476" fontSize={10} />
                <YAxis dataKey="category" type="category" stroke="#918476" fontSize={11} width={100} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1917', borderColor: '#c58b4b', borderRadius: '12px', color: '#fff' }}
                  formatter={(value: any) => [`₹${value.toLocaleString()}`, 'Revenue']}
                />
                <Bar dataKey="revenue" radius={[0, 8, 8, 0]}>
                  {MOCK_CATEGORY_SALES.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
