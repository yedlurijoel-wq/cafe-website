import React, { useState } from 'react';
import { useCafe } from '../../context/CafeContext';
import { Reservation } from '../../types';
import confetti from 'canvas-confetti';
import { 
  Calendar, 
  Clock, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Utensils, 
  Armchair
} from 'lucide-react';

export const ReservationPage: React.FC = () => {
  const { addReservation } = useCafe();

  const [customerName, setCustomerName] = useState('Ananya Gupta');
  const [customerPhone, setCustomerPhone] = useState('+91 97112 33445');
  const [customerEmail, setCustomerEmail] = useState('ananya.g@example.com');
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState(4);
  const [seatingPreference, setSeatingPreference] = useState<'Indoor' | 'Rooftop' | 'Garden' | 'Window Side'>('Rooftop');
  const [specialRequests, setSpecialRequests] = useState('Anniversary celebration table with warm ambient lighting.');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const res = await addReservation({
      customerName,
      customerPhone,
      customerEmail,
      date,
      time,
      guests,
      seatingPreference,
      specialRequests
    });

    setIsSubmitting(false);

    if (!res) {
      return;
    }

    setConfirmedReservation(res);

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <section className="py-12 bg-cafe-50 dark:bg-espresso-950 transition-colors min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cafe-200/80 dark:bg-espresso-800 text-cafe-800 dark:text-cafe-200 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amberGold" />
            <span>Instant Table Booking</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-espresso-950 dark:text-white">
            Reserve Your Table
          </h1>
          <p className="text-espresso-700 dark:text-cafe-300 text-sm sm:text-base mt-2">
            Guarantee your spot at CafeConnect. Enjoy rooftop views, indoor cozy ambiance, or garden dining.
          </p>
        </div>

        {confirmedReservation ? (
          /* Confirmation State */
          <div className="bg-white dark:bg-espresso-900 rounded-3xl p-8 border border-emerald-500/40 shadow-2xl text-center space-y-6 max-w-xl mx-auto animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Booking Confirmed
              </span>
              <h2 className="font-serif text-3xl font-bold text-espresso-950 dark:text-white mt-1">
                Reservation #{confirmedReservation.id}
              </h2>
            </div>

            <div className="p-6 rounded-2xl bg-cafe-50 dark:bg-espresso-950 text-left space-y-3 text-sm text-espresso-800 dark:text-cafe-200 border border-cafe-200 dark:border-espresso-800">
              <div className="flex justify-between border-b border-cafe-200 dark:border-espresso-800 pb-2">
                <span className="text-espresso-500 dark:text-cafe-400">Guest Name</span>
                <span className="font-bold text-espresso-900 dark:text-white">{confirmedReservation.customerName}</span>
              </div>
              <div className="flex justify-between border-b border-cafe-200 dark:border-espresso-800 pb-2">
                <span className="text-espresso-500 dark:text-cafe-400">Date & Time</span>
                <span className="font-bold text-espresso-900 dark:text-white">{confirmedReservation.date} at {confirmedReservation.time}</span>
              </div>
              <div className="flex justify-between border-b border-cafe-200 dark:border-espresso-800 pb-2">
                <span className="text-espresso-500 dark:text-cafe-400">Guests & Area</span>
                <span className="font-bold text-espresso-900 dark:text-white">{confirmedReservation.guests} Guests ({confirmedReservation.seatingPreference})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-espresso-500 dark:text-cafe-400">Status</span>
                <span className="font-bold uppercase text-emerald-600 dark:text-emerald-400">{confirmedReservation.status}</span>
              </div>
            </div>

            <button
              onClick={() => setConfirmedReservation(null)}
              className="px-8 py-3.5 rounded-2xl bg-cafe-600 text-white font-bold text-sm hover:bg-cafe-700 transition-transform active:scale-95"
            >
              Book Another Table
            </button>
          </div>
        ) : (
          /* Reservation Form */
          <div className="bg-white dark:bg-espresso-900 rounded-3xl p-6 sm:p-10 border border-cafe-200 dark:border-espresso-800 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-espresso-400 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white font-medium focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-espresso-400 absolute left-3 top-3.5" />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white font-medium focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-espresso-400 absolute left-3 top-3.5" />
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white font-medium focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                    Reservation Date *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-espresso-400 absolute left-3 top-3.5" />
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white font-medium focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                    Time Slot *
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-espresso-400 absolute left-3 top-3.5" />
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white font-medium focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                    >
                      <option value="12:00">12:00 PM (Lunch)</option>
                      <option value="13:30">01:30 PM (Lunch)</option>
                      <option value="17:00">05:00 PM (High Tea)</option>
                      <option value="19:30">07:30 PM (Dinner)</option>
                      <option value="21:00">09:00 PM (Late Dinner)</option>
                    </select>
                  </div>
                </div>

                {/* Guests count */}
                <div>
                  <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                    Number of Guests *
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-espresso-400 absolute left-3 top-3.5" />
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full pl-9 pr-4 py-3 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white font-medium focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>

              {/* Seating Preference Selector */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 flex items-center gap-1">
                  <Armchair className="w-4 h-4 text-amberGold" /> Seating Preference
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['Indoor', 'Rooftop', 'Garden', 'Window Side'] as const).map((pref) => {
                    const isSelected = seatingPreference === pref;
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setSeatingPreference(pref)}
                        className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all text-center ${
                          isSelected
                            ? 'bg-cafe-600 text-white border-cafe-600 shadow-md'
                            : 'bg-cafe-50 dark:bg-espresso-950 text-espresso-800 dark:text-cafe-200 border-cafe-200 dark:border-espresso-800 hover:border-cafe-400'
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                  Special Requests / Occasion
                </label>
                <textarea
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="e.g. Birthday celebration, high chair needed..."
                  className="w-full p-3 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cafe-600 to-amberGold hover:from-cafe-700 hover:to-amber-600 text-white font-bold text-base shadow-warm-glow transition-transform active:scale-95"
              >
                {isSubmitting ? 'Saving Reservation...' : 'Confirm Table Reservation'}
              </button>

            </form>
          </div>
        )}

      </div>
    </section>
  );
};
