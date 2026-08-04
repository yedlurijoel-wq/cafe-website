import React from 'react';
import { useCafe } from './context/CafeContext';

// Layout
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/layout/ToastContainer';

// Home Page Sections
import { Hero } from './components/home/Hero';
import { PopularDishes } from './components/home/PopularDishes';
import { TodaysSpecials } from './components/home/TodaysSpecials';
import { Testimonials } from './components/home/Testimonials';
import { AboutPreview } from './components/home/AboutPreview';

// Pages
import { MenuCatalog } from './components/menu/MenuCatalog';
import { ItemDetailsModal } from './components/menu/ItemDetailsModal';
import { ReservationPage } from './components/reservation/ReservationPage';
import { AboutPage } from './components/about/AboutPage';
import { ContactPage } from './components/contact/ContactPage';

// Cart & Orders
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutModal } from './components/cart/CheckoutModal';
import { OrderTrackerModal } from './components/orders/OrderTrackerModal';

// Admin
import { AdminDashboard } from './components/admin/AdminDashboard';

const App: React.FC = () => {
  const { activeTab, userRole } = useCafe();

  const renderPage = () => {
    // If admin role and admin tab, show dashboard
    if (userRole === 'admin' && activeTab === 'admin') {
      return <AdminDashboard />;
    }

    switch (activeTab) {
      case 'home':
        return (
          <>
            <Hero />
            <PopularDishes />
            <TodaysSpecials />
            <AboutPreview />
            <Testimonials />
          </>
        );
      case 'menu':
        return <MenuCatalog />;
      case 'reservation':
        return <ReservationPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return (
          <>
            <Hero />
            <PopularDishes />
            <TodaysSpecials />
            <AboutPreview />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cafe-50 dark:bg-espresso-950 transition-colors duration-300">
      <Navbar />

      <main className="flex-1">
        {renderPage()}
      </main>

      <Footer />

      {/* Global Modals & Overlays */}
      <CartDrawer />
      <CheckoutModal />
      <ItemDetailsModal />
      <OrderTrackerModal />
      <ToastContainer />
    </div>
  );
};

export default App;
