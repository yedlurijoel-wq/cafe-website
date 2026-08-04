import React from 'react';
import { useCafe } from '../../context/CafeContext';
import { OrderStatus } from '../../types';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  ChefHat, 
  UtensilsCrossed, 
  Sparkles,
  ShoppingBag
} from 'lucide-react';

export const OrderTrackerModal: React.FC = () => {
  const { activeOrderForTracker, setActiveOrderForTracker } = useCafe();

  if (!activeOrderForTracker) return null;

  const order = activeOrderForTracker;

  const steps: { status: OrderStatus; label: string; icon: any }[] = [
    { status: 'pending', label: 'Order Received', icon: Clock },
    { status: 'preparing', label: 'Preparing in Kitchen', icon: ChefHat },
    { status: 'ready', label: 'Ready to Serve', icon: UtensilsCrossed },
    { status: 'completed', label: 'Completed', icon: CheckCircle2 },
  ];

  const getStepIndex = (st: OrderStatus) => {
    switch (st) {
      case 'pending': return 0;
      case 'preparing': return 1;
      case 'ready': return 2;
      case 'completed': return 3;
      default: return 0;
    }
  };

  const currentIndex = getStepIndex(order.orderStatus);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-xl bg-white dark:bg-espresso-950 rounded-3xl shadow-2xl border border-cafe-200 dark:border-espresso-800 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-cafe-900 to-espresso-950 text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-amberGold tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Real-Time Kitchen Tracker
            </div>
            <h2 className="font-serif text-2xl font-bold mt-0.5">
              Order #{order.id}
            </h2>
          </div>

          <button
            onClick={() => setActiveOrderForTracker(null)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Stepper */}
        <div className="p-6 md:p-8 space-y-6">
          
          <div className="relative flex items-center justify-between">
            {/* Connecting line */}
            <div className="absolute top-5 left-8 right-8 h-1 bg-cafe-200 dark:bg-espresso-800 -z-0">
              <div 
                className="h-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
              ></div>
            </div>

            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isPassed = idx <= currentIndex;
              const isCurrent = idx === currentIndex;

              return (
                <div key={step.status} className="relative z-10 flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all shadow-md ${
                    isCurrent
                      ? 'bg-emerald-500 text-white ring-4 ring-emerald-500/20 scale-110 animate-bounce'
                      : isPassed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-cafe-100 dark:bg-espresso-900 text-espresso-400 dark:text-cafe-500 border border-cafe-200 dark:border-espresso-800'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[11px] font-bold mt-2 text-center max-w-[80px] ${
                    isPassed ? 'text-espresso-950 dark:text-white' : 'text-espresso-400 dark:text-cafe-500'
                  }`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Current Status Callout */}
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs text-emerald-900 dark:text-emerald-200">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
              <span>Current Status: <strong className="uppercase">{order.orderStatus}</strong></span>
            </div>
            <span className="text-[11px] text-espresso-500 dark:text-cafe-400 font-mono">
              Placed at: {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          {/* Order Items Summary */}
          <div className="space-y-2 pt-2 border-t border-cafe-200 dark:border-espresso-800">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-cafe-600 dark:text-cafe-400">
              Ordered Items
            </h4>
            <div className="max-h-40 overflow-y-auto space-y-2 pr-1">
              {order.items.map(({ item, quantity }, index) => (
                <div key={index} className="flex justify-between items-center text-xs p-2 rounded-xl bg-cafe-50 dark:bg-espresso-900">
                  <div className="flex items-center gap-2">
                    <img src={item.image} alt={item.name} className="w-8 h-8 rounded-lg object-cover" />
                    <span className="font-bold text-espresso-900 dark:text-white">{quantity}x {item.name}</span>
                  </div>
                  <span className="font-serif font-bold text-espresso-900 dark:text-white">₹{item.price * quantity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Total */}
          <div className="pt-4 border-t border-cafe-200 dark:border-espresso-800 flex justify-between items-center text-sm font-bold text-espresso-950 dark:text-white">
            <span>Total Paid ({order.paymentMethod.toUpperCase()})</span>
            <span className="font-serif text-xl text-cafe-600 dark:text-amberGold">₹{order.totalPrice}</span>
          </div>

          <button
            onClick={() => setActiveOrderForTracker(null)}
            className="w-full py-3 rounded-xl bg-cafe-600 text-white font-bold text-xs hover:bg-cafe-700"
          >
            Close Tracker
          </button>

        </div>

      </div>
    </div>
  );
};
