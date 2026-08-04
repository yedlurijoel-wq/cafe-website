import React from 'react';
import { useCafe } from '../../context/CafeContext';
import { Star, Plus, CheckCircle2, XCircle, Eye, Sparkles } from 'lucide-react';

export const PopularDishes: React.FC = () => {
  const { menuItems, addToCart, openItemModal, setActiveTab } = useCafe();

  const popularItems = menuItems.filter(item => item.isPopular || item.isSpecial).slice(0, 4);

  return (
    <section className="py-16 bg-cafe-50 dark:bg-espresso-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 text-amberGold font-semibold text-sm tracking-wider uppercase mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Customer Favorites</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso-950 dark:text-white">
              Popular Dishes & Brews
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('menu')}
            className="mt-4 md:mt-0 font-semibold text-cafe-600 dark:text-cafe-300 hover:text-amberGold transition-colors flex items-center gap-1 group text-sm"
          >
            <span>View Full Menu ({menuItems.length} items)</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularItems.map((item) => {
            const isAvailable = item.isAvailable && item.stockQuantity > 0;
            return (
              <div
                key={item.id}
                className="group rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200/80 dark:border-espresso-800 shadow-md hover:shadow-warm-glow transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Card Top / Image */}
                <div className="relative h-48 overflow-hidden bg-cafe-100 dark:bg-espresso-800">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Stock Availability Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5 backdrop-blur-md ${
                      isAvailable 
                        ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40' 
                        : 'bg-rose-950/80 text-rose-300 border border-rose-500/40'
                    }`}>
                      {isAvailable ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Available</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5 text-rose-400" />
                          <span>Out of Stock</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold flex items-center gap-1 border border-white/20">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{item.rating}</span>
                  </div>

                  {/* Quick Inspect Overlay */}
                  <button
                    onClick={() => openItemModal(item)}
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2 font-semibold text-sm"
                  >
                    <Eye className="w-5 h-5" /> View Details
                  </button>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[11px] font-bold tracking-wider uppercase text-cafe-600 dark:text-cafe-400">
                      {item.category}
                    </span>
                    <h3 
                      onClick={() => openItemModal(item)}
                      className="font-serif text-lg font-bold text-espresso-950 dark:text-white cursor-pointer hover:text-cafe-600 transition-colors line-clamp-1 mt-0.5"
                    >
                      {item.name}
                    </h3>
                    <p className="text-xs text-espresso-600 dark:text-cafe-300/80 line-clamp-2 mt-1">
                      {item.description}
                    </p>
                  </div>

                  {/* Price & Add to Cart */}
                  <div className="flex items-center justify-between pt-2 border-t border-cafe-100 dark:border-espresso-800">
                    <div>
                      <span className="text-xs text-espresso-500 dark:text-cafe-400 block">Price</span>
                      <span className="text-xl font-extrabold text-espresso-950 dark:text-white font-serif">
                        ₹{item.price}
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(item)}
                      disabled={!isAvailable}
                      className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm ${
                        isAvailable
                          ? 'bg-cafe-600 hover:bg-cafe-700 text-white active:scale-95 shadow-warm-glow'
                          : 'bg-gray-200 dark:bg-espresso-800 text-gray-400 dark:text-espresso-600 cursor-not-allowed'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                      <span>{isAvailable ? 'Add' : 'Unavailable'}</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
