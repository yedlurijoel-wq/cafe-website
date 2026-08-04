import React, { useState } from 'react';
import { useCafe } from '../../context/CafeContext';
import { 
  X, 
  Star, 
  Plus, 
  Minus, 
  CheckCircle2, 
  XCircle, 
  Flame, 
  ShoppingBag,
  Info,
  Utensils
} from 'lucide-react';

export const ItemDetailsModal: React.FC = () => {
  const { selectedItemForModal, closeItemModal, addToCart, menuItems, openItemModal } = useCafe();
  const [quantity, setQuantity] = useState(1);

  if (!selectedItemForModal) return null;

  const item = selectedItemForModal;
  const isAvailable = item.isAvailable && item.stockQuantity > 0;

  // Find similar items from the same category
  const similarItems = menuItems
    .filter(i => i.category === item.category && i.id !== item.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(item, quantity);
    closeItemModal();
    setQuantity(1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-sm animate-fadeIn">
      
      <div 
        className="relative w-full max-w-3xl bg-white dark:bg-espresso-950 rounded-3xl shadow-2xl border border-cafe-200 dark:border-espresso-800 overflow-hidden my-8 transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={closeItemModal}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          
          {/* Image Side */}
          <div className="md:col-span-6 relative h-64 md:h-auto bg-cafe-100 dark:bg-espresso-900">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden"></div>
            
            {/* Live Stock Badge */}
            <div className="absolute top-4 left-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5 backdrop-blur-md ${
                isAvailable 
                  ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/40' 
                  : 'bg-rose-950/90 text-rose-300 border border-rose-500/40'
              }`}>
                {isAvailable ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>In Stock ({item.stockQuantity} available)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-3.5 h-3.5 text-rose-400" />
                    <span>Out of Stock</span>
                  </>
                )}
              </span>
            </div>
          </div>

          {/* Details Side */}
          <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-cafe-600 dark:text-cafe-400">
                  {item.category}
                </span>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold border border-amber-500/20">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{item.rating} ({item.reviewsCount} reviews)</span>
                </div>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-espresso-950 dark:text-white">
                {item.name}
              </h2>

              <p className="text-xs sm:text-sm text-espresso-700 dark:text-cafe-300 leading-relaxed">
                {item.description}
              </p>

              {/* Calories & Diet */}
              <div className="flex items-center gap-4 pt-2 text-xs">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cafe-100 dark:bg-espresso-900 text-espresso-800 dark:text-cafe-200 border border-cafe-200 dark:border-espresso-800">
                  <Flame className="w-4 h-4 text-amberGold" />
                  <span><strong>{item.calories}</strong> kcal</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-cafe-100 dark:bg-espresso-900 text-espresso-800 dark:text-cafe-200 border border-cafe-200 dark:border-espresso-800 font-semibold capitalize">
                  Diet: {item.dietType}
                </div>
              </div>

              {/* Ingredients Tags */}
              <div className="pt-2">
                <span className="text-xs font-bold text-espresso-500 dark:text-cafe-400 block mb-1.5">
                  Ingredients:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {item.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-cafe-100 dark:bg-espresso-800 text-espresso-700 dark:text-cafe-300 text-[11px] font-medium"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing & Add to Cart Section */}
            <div className="space-y-4 pt-4 border-t border-cafe-200 dark:border-espresso-800">
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-espresso-500 dark:text-cafe-400 block">Unit Price</span>
                  <span className="text-3xl font-extrabold font-serif text-espresso-950 dark:text-white">
                    ₹{item.price * quantity}
                  </span>
                </div>

                {/* Quantity Controls */}
                {isAvailable && (
                  <div className="flex items-center gap-3 bg-cafe-100 dark:bg-espresso-900 p-1.5 rounded-2xl border border-cafe-200 dark:border-espresso-800">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1.5 rounded-xl bg-white dark:bg-espresso-800 text-espresso-800 dark:text-white hover:bg-cafe-200"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-sm px-2 text-espresso-900 dark:text-white">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(item.stockQuantity, quantity + 1))}
                      className="p-1.5 rounded-xl bg-white dark:bg-espresso-800 text-espresso-800 dark:text-white hover:bg-cafe-200"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!isAvailable}
                className={`w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md ${
                  isAvailable
                    ? 'bg-gradient-to-r from-cafe-600 to-amberGold hover:from-cafe-700 hover:to-amber-600 text-white shadow-warm-glow active:scale-95'
                    : 'bg-gray-200 dark:bg-espresso-800 text-gray-400 dark:text-espresso-600 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-5 h-5" />
                <span>{isAvailable ? `Add ${quantity} to Cart • ₹${item.price * quantity}` : 'Currently Out of Stock'}</span>
              </button>

            </div>

          </div>

        </div>

        {/* Similar Recommended Items Footer */}
        {similarItems.length > 0 && (
          <div className="p-6 bg-cafe-50 dark:bg-espresso-900/60 border-t border-cafe-200 dark:border-espresso-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-espresso-600 dark:text-cafe-400 mb-3">
              You Might Also Like
            </h4>
            <div className="grid grid-cols-3 gap-3">
              {similarItems.map(sim => (
                <div
                  key={sim.id}
                  onClick={() => openItemModal(sim)}
                  className="flex items-center gap-3 p-2 rounded-xl bg-white dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 cursor-pointer hover:border-cafe-500 transition-colors"
                >
                  <img src={sim.image} alt={sim.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-espresso-900 dark:text-white truncate">{sim.name}</p>
                    <p className="text-[10px] text-cafe-600 dark:text-cafe-400 font-serif font-bold">₹{sim.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
