import React from 'react';
import { useCafe } from '../../context/CafeContext';
import { Utensils, Calendar, Sparkles, CheckCircle, ArrowRight, Clock, Star } from 'lucide-react';

export const Hero: React.FC = () => {
  const { setActiveTab } = useCafe();

  return (
    <section className="relative overflow-hidden py-12 md:py-20 bg-gradient-to-b from-cafe-100/80 via-cafe-50 to-cafe-50 dark:from-espresso-950 dark:via-espresso-900 dark:to-espresso-950 transition-colors duration-300">
      
      {/* Glow blobs background */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-cafe-300/30 dark:bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-400/20 dark:bg-cafe-700/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Live Availability Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cafe-200/70 dark:bg-espresso-800/80 border border-cafe-300 dark:border-espresso-700 shadow-sm text-xs md:text-sm font-semibold text-cafe-800 dark:text-cafe-200">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Smart Real-Time Stock Engine Active</span>
              <Sparkles className="w-4 h-4 text-amberGold" />
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-espresso-950 dark:text-white leading-[1.15] tracking-tight">
              Fresh Brews, Artisanal Bakes &{' '}
              <span className="bg-gradient-to-r from-cafe-600 via-amberGold to-amber-600 bg-clip-text text-transparent">
                Live Inventory
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-espresso-700 dark:text-cafe-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Browse our live menu, check real-time availability before ordering, order online for table delivery or takeaway, and instantly book your favorite table.
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => setActiveTab('menu')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cafe-600 to-amberGold text-white font-bold text-base shadow-warm-glow hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                <Utensils className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Explore Live Menu</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setActiveTab('reservation')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white dark:bg-espresso-900 border-2 border-cafe-300 dark:border-espresso-700 text-espresso-900 dark:text-cafe-100 font-bold text-base hover:bg-cafe-100 dark:hover:bg-espresso-800 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5 text-amberGold" />
                <span>Reserve a Table</span>
              </button>
            </div>

            {/* Key Value Props Ticker */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-cafe-200 dark:border-espresso-800/80 max-w-xl mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-amberGold font-bold text-lg">
                  <Star className="w-4 h-4 fill-amberGold" /> 4.9/5
                </div>
                <span className="text-xs text-espresso-600 dark:text-cafe-400">1,200+ Reviews</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-lg">
                  <CheckCircle className="w-4 h-4" /> Live
                </div>
                <span className="text-xs text-espresso-600 dark:text-cafe-400">Stock Availability</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-cafe-600 dark:text-cafe-300 font-bold text-lg">
                  <Clock className="w-4 h-4" /> ~15 Min
                </div>
                <span className="text-xs text-espresso-600 dark:text-cafe-400">Average Preparation</span>
              </div>
            </div>

          </div>

          {/* Right Visual Image Banner */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Banner Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-espresso-800 group">
                <img 
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80" 
                  alt="CafeConnect Ambience and Fresh Coffee" 
                  className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-transparent to-transparent"></div>
                
                {/* Floating Dish Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel text-espresso-900 dark:text-white shadow-xl flex items-center justify-between border border-white/40">
                  <div className="flex items-center gap-3">
                    <img 
                      src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=120&q=80" 
                      alt="Cappuccino"
                      className="w-12 h-12 rounded-xl object-cover" 
                    />
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-amberGold">Chef's Signature</span>
                      <h4 className="font-bold text-sm">Artisanal Cappuccino</h4>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500 text-white font-bold text-xs">
                    ₹180 • Available
                  </span>
                </div>
              </div>

              {/* Floating Pill - Top Right */}
              <div className="absolute -top-4 -right-4 p-3 rounded-2xl bg-white dark:bg-espresso-900 shadow-xl border border-cafe-200 dark:border-espresso-700 flex items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amberGold flex items-center justify-center font-bold text-lg">
                  ☕
                </div>
                <div className="text-left pr-2">
                  <p className="text-xs font-bold text-espresso-900 dark:text-white">Freshly Brewed</p>
                  <p className="text-[10px] text-espresso-600 dark:text-cafe-400">100% Arabica Beans</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
