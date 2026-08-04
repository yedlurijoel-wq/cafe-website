import React from 'react';
import { Coffee, Award, Heart, ShieldCheck, Sparkles, Users } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const team = [
    {
      name: 'Chef Marcus Vance',
      role: 'Executive Head Chef',
      bio: 'French culinary trained with 12 years of experience in gourmet bakery & artisanal sourdoughs.',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Elena Rostova',
      role: 'Master Lead Barista',
      bio: 'Certified Q-Grader and national espresso latte art champion passionate about single-origin Arabicas.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Arjun Kapoor',
      role: 'Founding General Manager',
      bio: 'Spearheading customer excellence, sustainable farm-to-table sourcing, and digital smart dining.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=600&q=80'
  ];

  return (
    <section className="py-12 bg-cafe-50 dark:bg-espresso-950 transition-colors min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cafe-200/80 dark:bg-espresso-800 text-cafe-800 dark:text-cafe-200 text-xs font-bold uppercase tracking-wider">
            <Coffee className="w-3.5 h-3.5 text-amberGold" />
            <span>The CafeConnect Story</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-espresso-950 dark:text-white">
            Crafting Coffee & Culinary Memories
          </h1>
          <p className="text-espresso-700 dark:text-cafe-300 text-sm sm:text-base leading-relaxed">
            Founded in 2022, CafeConnect was built on a simple promise: serve exceptionally roasted artisanal coffee, bake fresh gourmet treats daily, and give customers seamless digital transparency over live food availability.
          </p>
        </div>

        {/* Core Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amberGold flex items-center justify-center mx-auto font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-espresso-950 dark:text-white">100% Micro-Lot Arabica</h3>
            <p className="text-xs text-espresso-600 dark:text-cafe-300 leading-relaxed">
              We source directly from shade-grown ethical coffee estates across Chikmagalur and Coorg.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-espresso-950 dark:text-white">Real-Time Kitchen Stock</h3>
            <p className="text-xs text-espresso-600 dark:text-cafe-300 leading-relaxed">
              Our real-time stock availability engine ensures you never order an out-of-stock item.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto font-bold">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-espresso-950 dark:text-white">Warm Cafe Ambience</h3>
            <p className="text-xs text-espresso-600 dark:text-cafe-300 leading-relaxed">
              Designed for remote work, friendly catch-ups, and cozy evening dates with rooftop seating options.
            </p>
          </div>
        </div>

        {/* Master Team Section */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-cafe-600 dark:text-cafe-400">
              The Craftsmen Behind Your Cup
            </span>
            <h2 className="font-serif text-3xl font-bold text-espresso-950 dark:text-white mt-1">
              Meet Our Culinary Team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div
                key={i}
                className="rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 overflow-hidden shadow-md group"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="text-[11px] font-bold text-amberGold uppercase tracking-wider">
                    {member.role}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-espresso-950 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-xs text-espresso-600 dark:text-cafe-300 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo Gallery Grid */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold text-espresso-950 dark:text-white">
              Inside CafeConnect
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt="CafeConnect gallery"
                className="rounded-2xl h-48 w-full object-cover shadow-md hover:scale-105 transition-transform duration-300"
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
