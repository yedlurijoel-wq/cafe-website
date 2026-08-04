import React, { useState } from 'react';
import { useCafe } from '../../context/CafeContext';
import { OverviewTab } from './OverviewTab';
import { MenuManagementTab } from './MenuManagementTab';
import { OrdersManagementTab } from './OrdersManagementTab';
import { ReservationsManagementTab } from './ReservationsManagementTab';
import { 
  LayoutDashboard, 
  Utensils, 
  ShoppingBag, 
  CalendarCheck, 
  Users, 
  BarChart3, 
  ShieldCheck,
  Coffee
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { orders, reservations, menuItems } = useCafe();
  const [activeAdminTab, setActiveAdminTab] = useState<string>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'menu', label: 'Menu Management', icon: Utensils },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, badge: orders.filter(o => o.orderStatus === 'pending' || o.orderStatus === 'preparing').length },
    { id: 'reservations', label: 'Reservations', icon: CalendarCheck, badge: reservations.filter(r => r.status === 'pending').length },
  ];

  const renderTabContent = () => {
    switch (activeAdminTab) {
      case 'overview':
        return <OverviewTab />;
      case 'menu':
        return <MenuManagementTab />;
      case 'orders':
        return <OrdersManagementTab />;
      case 'reservations':
        return <ReservationsManagementTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <section className="py-8 bg-cafe-50 dark:bg-espresso-950 transition-colors min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Admin Header Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-amber-600 to-amber-700 text-white shadow-xl">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-espresso-950 dark:text-white">
                Admin Dashboard
              </h1>
              <p className="text-xs text-espresso-500 dark:text-cafe-400 font-medium">
                CafeConnect Management Console • Real-Time Operations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-espresso-500 dark:text-cafe-400">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              Kitchen Live
            </span>
            <span className="px-3 py-1.5 rounded-full bg-cafe-200/60 dark:bg-espresso-800 font-semibold">
              {menuItems.length} Menu Items
            </span>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeAdminTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveAdminTab(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all duration-300 border ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white border-transparent shadow-lg scale-[1.02]'
                    : 'bg-white dark:bg-espresso-900 text-espresso-800 dark:text-cafe-200 border-cafe-200 dark:border-espresso-800 hover:border-amber-500/50 hover:text-amber-700 dark:hover:text-amber-400'
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className={`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center ${
                    isActive
                      ? 'bg-white text-amber-700'
                      : 'bg-amber-500 text-white'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Rendered Tab Content */}
        <div>
          {renderTabContent()}
        </div>

      </div>
    </section>
  );
};
