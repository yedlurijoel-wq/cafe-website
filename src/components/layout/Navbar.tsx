import React, { useState } from 'react';
import { useCafe } from '../../context/CafeContext';
import { 
  Coffee, 
  ShoppingBag, 
  Sun, 
  Moon, 
  UserCheck, 
  ShieldAlert, 
  Menu as MenuIcon, 
  X, 
  Clock,
  CalendarCheck
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    userRole, 
    setUserRole, 
    theme, 
    toggleTheme, 
    setIsCartOpen, 
    getCartTotal,
    activeOrderForTracker,
    setActiveOrderForTracker
  } = useCafe();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { itemCount } = getCartTotal();

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'reservation', label: 'Table Booking' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const handleRoleToggle = () => {
    const nextRole = userRole === 'customer' ? 'admin' : 'customer';
    setUserRole(nextRole);
    if (nextRole === 'admin') {
      setActiveTab('admin');
    } else if (activeTab === 'admin') {
      setActiveTab('home');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-cafe-50/90 dark:bg-espresso-950/90 border-b border-cafe-200/50 dark:border-espresso-800/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cafe-600 to-amberGold text-white flex items-center justify-center shadow-warm-glow group-hover:scale-105 transition-transform duration-300">
              <Coffee className="w-6 h-6 animate-pulse-slow" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold bg-gradient-to-r from-espresso-900 via-cafe-800 to-cafe-600 dark:from-white dark:via-cafe-200 dark:to-cafe-400 bg-clip-text text-transparent">
                CafeConnect
              </span>
              <span className="block text-[10px] uppercase tracking-widest font-semibold text-cafe-600 dark:text-cafe-400">
                Artisanal & Smart
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-cafe-100/60 dark:bg-espresso-900/60 p-1.5 rounded-full border border-cafe-200/60 dark:border-espresso-800/60 shadow-inner">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id && userRole === 'customer';
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    if (userRole === 'admin') setUserRole('customer');
                    handleNavClick(link.id);
                  }}
                  className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-cafe-600 text-white shadow-md'
                      : 'text-espresso-700 dark:text-cafe-200 hover:text-cafe-600 dark:hover:text-white hover:bg-cafe-200/40 dark:hover:bg-espresso-800/50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            {userRole === 'admin' && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
                  activeTab === 'admin'
                    ? 'bg-amberGold text-white shadow-md'
                    : 'text-amber-600 dark:text-amber-400 hover:bg-amber-500/10'
                }`}
              >
                Admin Panel
              </button>
            )}
          </nav>

          {/* Right Action Icons & Role Switcher */}
          <div className="flex items-center gap-3">

            {/* Active Order Tracker Button */}
            {activeOrderForTracker && (
              <button
                onClick={() => setActiveOrderForTracker(activeOrderForTracker)}
                className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/20 transition-all animate-pulse"
                title="View Active Order"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Track Order</span>
              </button>
            )}

            {/* Role Switcher Pill */}
            <button
              onClick={handleRoleToggle}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 border ${
                userRole === 'admin'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white border-amber-500 shadow-md'
                  : 'bg-cafe-200/50 dark:bg-espresso-800/60 text-espresso-800 dark:text-cafe-200 border-cafe-300 dark:border-espresso-700 hover:border-cafe-500'
              }`}
              title="Click to switch between Customer and Admin Mode"
            >
              {userRole === 'admin' ? (
                <>
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-200" />
                  <span>Admin Mode</span>
                </>
              ) : (
                <>
                  <UserCheck className="w-3.5 h-3.5 text-cafe-600 dark:text-cafe-400" />
                  <span>Customer View</span>
                </>
              )}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-cafe-100 dark:bg-espresso-900 text-espresso-700 dark:text-cafe-300 hover:text-cafe-600 dark:hover:text-amberGold transition-colors border border-cafe-200 dark:border-espresso-800"
              aria-label="Toggle dark theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Cart Icon */}
            {userRole === 'customer' && (
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-full bg-cafe-600 text-white hover:bg-cafe-700 transition-transform active:scale-95 shadow-warm-glow flex items-center justify-center"
                aria-label="View Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-amberGold text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-espresso-950 animate-bounce">
                    {itemCount}
                  </span>
                )}
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-espresso-800 dark:text-cafe-200 hover:bg-cafe-200/50 dark:hover:bg-espresso-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cafe-50/95 dark:bg-espresso-950/95 border-b border-cafe-200 dark:border-espresso-800 px-4 pt-2 pb-6 space-y-2 backdrop-blur-xl">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                if (userRole === 'admin') setUserRole('customer');
                handleNavClick(link.id);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl font-medium text-base transition-colors ${
                activeTab === link.id && userRole === 'customer'
                  ? 'bg-cafe-600 text-white font-semibold'
                  : 'text-espresso-800 dark:text-cafe-200 hover:bg-cafe-200/40 dark:hover:bg-espresso-900'
              }`}
            >
              {link.label}
            </button>
          ))}

          {userRole === 'admin' && (
            <button
              onClick={() => handleNavClick('admin')}
              className="w-full text-left px-4 py-3 rounded-xl font-semibold text-base bg-amber-600/20 text-amber-600 dark:text-amber-400 border border-amber-500/30"
            >
              Go to Admin Dashboard
            </button>
          )}

          <div className="pt-3 border-t border-cafe-200 dark:border-espresso-800 flex items-center justify-between text-xs text-espresso-600 dark:text-cafe-400">
            <span>Role: <strong className="capitalize">{userRole}</strong></span>
            <button
              onClick={handleRoleToggle}
              className="text-cafe-600 font-bold underline"
            >
              Switch Role
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
