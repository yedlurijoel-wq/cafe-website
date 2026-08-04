import React from 'react';
import { useCafe } from '../../context/CafeContext';
import { Coffee, Award, Users, HeartHandshake, ArrowRight } from 'lucide-react';

export const AboutPreview: React.FC = () => {
  const { setActiveTab } = useCafe();

  return (
    <section className="py-16 bg-cafe-50 dark:bg-espresso-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cafe-200/80 dark:bg-espresso-800 text-cafe-800 dark:text-cafe-200 text-xs font-bold uppercase tracking-wider">
              <Coffee className="w-4 h-4 text-cafe-600" />
              <span>Our Artisanal Heritage</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso-950 dark:text-white leading-tight">
              Where Craft Coffee Meets Modern Digital Convenience
            </h2>

            <p className="text-espresso-700 dark:text-cafe-300 text-sm sm:text-base leading-relaxed">
              Founded with a passion for single-origin Arabica roasts and organic kitchen creations, CafeConnect bridges the gap between traditional cafe craftsmanship and modern real-time technology.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-sm flex items-start gap-3">
                <Award className="w-6 h-6 text-amberGold shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-espresso-900 dark:text-white">Master Baristas</h4>
                  <p className="text-xs text-espresso-600 dark:text-cafe-400">Award-winning espresso crafting</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-sm flex items-start gap-3">
                <HeartHandshake className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-espresso-900 dark:text-white">Fresh & Organic</h4>
                  <p className="text-xs text-espresso-600 dark:text-cafe-400">Locally sourced farm ingredients</p>
                </div>
              </div>
            </div>

            <div>
              <button
                onClick={() => setActiveTab('about')}
                className="px-6 py-3 rounded-xl bg-cafe-600 text-white font-bold text-sm hover:bg-cafe-700 transition-all shadow-md flex items-center gap-2"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80"
                alt="Coffee Brewing"
                className="rounded-3xl object-cover h-64 w-full shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80"
                alt="Cafe Ambiance"
                className="rounded-3xl object-cover h-64 w-full shadow-lg mt-8"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
