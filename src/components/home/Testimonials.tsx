import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      id: 'rev-1',
      name: 'Dr. Sneha Roy',
      role: 'Regular Coffee Enthusiast',
      comment: 'CafeConnect is hands down the best cafe in town. The real-time menu status is super handy—I always know if my favorite Iced Caramel Macchiato is available before heading over!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 'rev-2',
      name: 'Karan Mehta',
      role: 'Tech Lead & Remote Worker',
      comment: 'The table reservation feature made our anniversary dinner seamless. Amazing ambiance, exceptional woodfired pizza, and lightning-fast service.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 'rev-3',
      name: 'Meera Deshmukh',
      role: 'Food Blogger',
      comment: 'The Belgium Truffle cake and Signature Cappuccino are top notch! I love how clean, responsive, and easy the ordering interface is.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    }
  ];

  return (
    <section className="py-16 bg-cafe-100/50 dark:bg-espresso-900/50 border-t border-b border-cafe-200/60 dark:border-espresso-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cafe-600 dark:text-cafe-400">
            Guest Experiences
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso-950 dark:text-white mt-1">
            Loved By Coffee Lovers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md flex flex-col justify-between space-y-4 relative"
            >
              <Quote className="w-8 h-8 text-cafe-300 dark:text-espresso-700 absolute top-4 right-4" />
              
              <div className="space-y-3 relative z-10">
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-espresso-800 dark:text-cafe-200 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-cafe-100 dark:border-espresso-800">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-amberGold"
                />
                <div>
                  <h4 className="font-bold text-sm text-espresso-950 dark:text-white">{rev.name}</h4>
                  <span className="text-xs text-espresso-500 dark:text-cafe-400">{rev.role}</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
