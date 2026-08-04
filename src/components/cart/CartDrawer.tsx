import React from 'react';
import { useCafe } from '../../context/CafeContext';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Sparkles,
  AlertCircle
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    clearCart, 
    getCartTotal,
    setIsCheckoutOpen
  } = useCafe();

  if (!isCartOpen) return null;

  const { subtotal, tax, total, itemCount } = getCartTotal();

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="absolute inset-0" 
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-espresso-950 border-l border-cafe-200 dark:border-espresso-800 shadow-2xl flex flex-col justify-between">
          
          {/* Cart Header */}
          <div className="p-6 border-b border-cafe-200 dark:border-espresso-800 flex items-center justify-between bg-cafe-50 dark:bg-espresso-900">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cafe-600 text-white shadow-warm-glow">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-espresso-950 dark:text-white">
                  Your Order Cart
                </h2>
                <span className="text-xs text-espresso-600 dark:text-cafe-400">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'} selected
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-espresso-600 hover:text-espresso-900 dark:text-cafe-400 dark:hover:text-white hover:bg-cafe-200/50 dark:hover:bg-espresso-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length > 0 ? (
              <>
                <div className="flex items-center justify-between text-xs text-espresso-500 dark:text-cafe-400 pb-2 border-b border-cafe-100 dark:border-espresso-800">
                  <span>Selected Items</span>
                  <button 
                    onClick={clearCart}
                    className="text-rose-500 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear All
                  </button>
                </div>

                {cart.map(({ item, quantity }) => {
                  const itemTotal = item.price * quantity;
                  const isStockAvailable = item.isAvailable && item.stockQuantity >= quantity;

                  return (
                    <div 
                      key={item.id}
                      className="p-4 rounded-2xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 flex gap-4 items-center justify-between"
                    >
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0" 
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm text-espresso-950 dark:text-white truncate">
                          {item.name}
                        </h4>
                        <p className="text-xs text-cafe-600 dark:text-cafe-400 font-serif font-bold">
                          ₹{item.price} x {quantity} = <span className="text-espresso-900 dark:text-white font-extrabold">₹{itemTotal}</span>
                        </p>

                        {!isStockAvailable && (
                          <span className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-0.5">
                            <AlertCircle className="w-3 h-3" /> Exceeds stock ({item.stockQuantity} available)
                          </span>
                        )}
                      </div>

                      {/* Quantity buttons & Remove */}
                      <div className="flex flex-col items-end gap-2">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-rose-500 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="flex items-center gap-2 bg-white dark:bg-espresso-950 p-1 rounded-xl border border-cafe-200 dark:border-espresso-800">
                          <button
                            onClick={() => updateCartQuantity(item.id, -1)}
                            className="p-1 rounded-lg text-espresso-700 dark:text-cafe-300 hover:bg-cafe-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center text-espresso-900 dark:text-white">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, 1)}
                            className="p-1 rounded-lg text-espresso-700 dark:text-cafe-300 hover:bg-cafe-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </>
            ) : (
              <div className="text-center py-20 text-espresso-500 dark:text-cafe-400 space-y-3">
                <ShoppingBag className="w-16 h-16 text-cafe-300 dark:text-espresso-700 mx-auto" />
                <h3 className="font-serif text-lg font-bold text-espresso-900 dark:text-white">Your Cart is Empty</h3>
                <p className="text-xs max-w-xs mx-auto">Explore our artisanal menu and add delicious food and drinks to your cart.</p>
              </div>
            )}
          </div>

          {/* Cart Footer Summary & CTA */}
          {cart.length > 0 && (
            <div className="p-6 bg-cafe-50 dark:bg-espresso-900 border-t border-cafe-200 dark:border-espresso-800 space-y-4">
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-espresso-700 dark:text-cafe-300">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-espresso-700 dark:text-cafe-300">
                  <span>5% Taxes & Service GST</span>
                  <span className="font-semibold">₹{tax}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-espresso-950 dark:text-white pt-2 border-t border-cafe-200 dark:border-espresso-800 font-serif">
                  <span>Total Amount</span>
                  <span className="text-cafe-600 dark:text-amberGold">₹{total}</span>
                </div>
              </div>

              <button
                onClick={handleProceedToCheckout}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cafe-600 to-amberGold hover:from-cafe-700 hover:to-amber-600 text-white font-bold text-sm shadow-warm-glow flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <span>Proceed to Checkout • ₹{total}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
