import React, { useState } from 'react';
import { useCafe } from '../../context/CafeContext';
import { PaymentMethod } from '../../types';
import confetti from 'canvas-confetti';
import { 
  X, 
  CreditCard, 
  QrCode, 
  Banknote, 
  CheckCircle2, 
  ShieldCheck, 
  Lock,
  User,
  Phone,
  Mail,
  MapPin,
  MessageSquare
} from 'lucide-react';

export const CheckoutModal: React.FC = () => {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    getCartTotal, 
    placeOrder 
  } = useCafe();

  const [customerName, setCustomerName] = useState('Aarav Sharma');
  const [customerPhone, setCustomerPhone] = useState('+91 98765 43210');
  const [customerEmail, setCustomerEmail] = useState('aarav.sharma@example.com');
  const [address, setAddress] = useState('Table #4 (Dine-in) or Flat 402, Indiranagar');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCheckoutOpen || cart.length === 0) return null;

  const { subtotal, tax, total } = getCartTotal();

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(async () => {
      const order = await placeOrder({
        customerName,
        customerPhone,
        customerEmail,
        address,
        paymentMethod,
        notes
      });

      setIsSubmitting(false);

      if (order) {
        // Trigger celebratory confetti
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-white dark:bg-espresso-950 rounded-3xl shadow-2xl border border-cafe-200 dark:border-espresso-800 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-6 bg-cafe-50 dark:bg-espresso-900 border-b border-cafe-200 dark:border-espresso-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-cafe-600 to-amberGold text-white shadow-warm-glow">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-espresso-950 dark:text-white">
                Checkout & Payment
              </h2>
              <p className="text-xs text-espresso-600 dark:text-cafe-400">
                Secure checkout • Instant order confirmation
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-2 rounded-xl text-espresso-600 hover:text-espresso-900 dark:text-cafe-400 dark:hover:text-white hover:bg-cafe-200/50 dark:hover:bg-espresso-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Form Body */}
        <form onSubmit={handleSubmitOrder} className="p-6 md:p-8 space-y-6">
          
          {/* Customer Details Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-cafe-600 dark:text-cafe-400 flex items-center gap-1.5">
              <User className="w-4 h-4" /> Customer Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-espresso-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white font-medium focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-espresso-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white font-medium focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-espresso-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white font-medium focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                  Table No. / Delivery Address *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-espresso-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white font-medium focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-3 pt-2 border-t border-cafe-200 dark:border-espresso-800">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-cafe-600 dark:text-cafe-400">
              Select Payment Method
            </h3>

            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'upi', label: 'UPI / QR Code', icon: QrCode },
                { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
              ].map((method) => {
                const Icon = method.icon;
                const isSelected = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                    className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-2 ${
                      isSelected
                        ? 'bg-cafe-600/10 dark:bg-amber-500/10 border-cafe-600 dark:border-amber-500 text-cafe-900 dark:text-amber-300 shadow-sm font-bold'
                        : 'bg-cafe-50 dark:bg-espresso-900 border-cafe-200 dark:border-espresso-800 text-espresso-700 dark:text-cafe-300 hover:border-cafe-400'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{method.label}</span>
                  </button>
                );
              })}
            </div>

            {/* UPI QR Simulation Box */}
            {paymentMethod === 'upi' && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs text-amber-900 dark:text-amber-200 mt-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-espresso-900 border border-amber-400 p-1 flex items-center justify-center font-bold text-base">
                    📱
                  </div>
                  <div>
                    <p className="font-bold">UPI ID: cafeconnect@upi</p>
                    <p className="text-[11px] text-amber-700 dark:text-amber-400">Scan QR or enter UPI ID on GPay / PhonePe / Paytm</p>
                  </div>
                </div>
                <span className="font-extrabold text-sm text-emerald-600 dark:text-emerald-400">Instant</span>
              </div>
            )}
          </div>

          {/* Notes Input */}
          <div>
            <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1 flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5" /> Preparation Notes / Requests
            </label>
            <input
              type="text"
              placeholder="e.g. Less sugar in coffee, extra napkins, serve together..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-cafe-50 dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 text-xs text-espresso-900 dark:text-white focus:ring-2 focus:ring-cafe-500 focus:outline-none"
            />
          </div>

          {/* Price Summary & Submit Button */}
          <div className="pt-4 border-t border-cafe-200 dark:border-espresso-800 space-y-3">
            <div className="flex justify-between items-center text-sm font-bold text-espresso-950 dark:text-white">
              <span>Total Payable</span>
              <span className="font-serif text-2xl text-cafe-600 dark:text-amberGold">₹{total}</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cafe-600 to-amberGold hover:from-cafe-700 hover:to-amber-600 text-white font-bold text-sm shadow-warm-glow flex items-center justify-center gap-2 transition-transform active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Processing Order...</span>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>Confirm Order & Pay ₹{total}</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
