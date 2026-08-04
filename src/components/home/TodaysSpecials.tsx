import React from 'react';
import { useCafe } from '../../context/CafeContext';
import { Sparkles, Utensils, Award, Flame } from 'lucide-react';

export const TodaysSpecials: React.FC = () => {
  const { menuItems, addToCart, setActiveTab } = useCafe();

  const specials = menuItems.filter(i => i.isSpecial).slice(0, 2);

  return (
    <section className="py-16 bg-gradient-to-r from-cafe-900 via-espresso-950 to-espresso-900 text-white relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider mb-3">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>Daily Kitchen Highlights</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Today's Chef Specials
          </h2>
          <p className="text-cafe-300 text-sm mt-2">
            Handcrafted with organic local ingredients, specially paired for today's menu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {specials.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-espresso-900/80 border border-cafe-700/40 p-6 md:p-8 backdrop-blur-md flex flex-col sm:flex-row gap-6 items-center shadow-2xl hover:border-amberGold/50 transition-colors"
            >
              <div className="relative w-full sm:w-44 h-44 rounded-2xl overflow-hidden shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-amberGold text-white text-[10px] font-extrabold uppercase">
                  Special
                </div>
              </div>

              <div className="space-y-3 text-center sm:text-left flex-1">
                <span className="text-xs font-bold text-amberGold tracking-wider uppercase">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl font-bold text-white">
                  {item.name}
                </h3>
                <p className="text-xs text-cafe-300 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-2 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-cafe-400 block">Special Price</span>
                    <span className="text-2xl font-serif font-extrabold text-amber-400">
                      ₹{item.price}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      if (item.isAvailable) {
                        addToCart(item);
                      } else {
                        setActiveTab('menu');
                      }
                    }}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amberGold to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs shadow-md transition-transform active:scale-95 flex items-center gap-1.5"
                  >
                    <Utensils className="w-4 h-4" />
                    <span>Order Special</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
