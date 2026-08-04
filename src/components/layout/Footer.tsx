import React from 'react';
import { useCafe } from '../../context/CafeContext';
import { Coffee, MapPin, Phone, Mail, Clock, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveTab, setUserRole } = useCafe();

  return (
    <footer className="bg-espresso-950 text-cafe-200 pt-16 pb-8 border-t border-espresso-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cafe-600 to-amberGold text-white flex items-center justify-center">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold text-white">
                CafeConnect
              </span>
            </div>
            <p className="text-sm text-cafe-300/80 leading-relaxed">
              Experience the finest handcrafted espresso, gourmet bakery treats, and delicious fresh meals with real-time stock availability and instant online table booking.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                Open Now • Live Kitchen Status
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif text-lg font-semibold mb-4">Quick Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {['home', 'menu', 'reservation', 'about', 'contact'].map((tab) => (
                <li key={tab}>
                  <button
                    onClick={() => {
                      setUserRole('customer');
                      setActiveTab(tab);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="capitalize text-cafe-300/80 hover:text-amberGold transition-colors flex items-center gap-2"
                  >
                    <span className="text-cafe-500">›</span> {tab === 'reservation' ? 'Table Reservation' : tab}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => {
                    setUserRole('admin');
                    setActiveTab('admin');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-amber-400 font-semibold hover:underline flex items-center gap-2 mt-2"
                >
                  <span className="text-amber-500">⚡</span> Admin Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-white font-serif text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amberGold" /> Opening Hours
            </h3>
            <ul className="space-y-2 text-sm text-cafe-300/80">
              <li className="flex justify-between pb-1 border-b border-espresso-800/50">
                <span>Monday - Friday</span>
                <span className="font-semibold text-white">8:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between pb-1 border-b border-espresso-800/50">
                <span>Saturday</span>
                <span className="font-semibold text-white">8:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="font-semibold text-white">9:00 AM - 11:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-serif text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm text-cafe-300/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amberGold shrink-0 mt-0.5" />
                <span>42 Boulevard Artisanal Lane, Indiranagar, Bengaluru - 560038</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amberGold shrink-0" />
                <span>+91 (80) 4567 8900</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amberGold shrink-0" />
                <span>hello@cafeconnect.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-espresso-800/60 text-center md:flex md:justify-between md:items-center text-xs text-cafe-400">
          <p>© {new Date().getFullYear()} CafeConnect. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center justify-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for cafe lovers everywhere
          </p>
        </div>
      </div>
    </footer>
  );
};
