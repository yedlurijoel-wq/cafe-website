import React, { useState } from 'react';
import { useCafe } from '../../context/CafeContext';
import { 
  CalendarCheck, 
  Clock, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Search,
  User,
  Phone,
  Mail,
  Armchair,
  MessageSquare
} from 'lucide-react';

export const ReservationsManagementTab: React.FC = () => {
  const { reservations, updateReservationStatus } = useCafe();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReservations = reservations.filter(res => {
    if (statusFilter !== 'all' && res.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        res.id.toLowerCase().includes(q) ||
        res.customerName.toLowerCase().includes(q) ||
        res.customerPhone.includes(q)
      );
    }
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-1 w-fit">
            <CheckCircle2 className="w-3.5 h-3.5" /> Confirmed
          </span>
        );
      case 'pending':
        return (
          <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 text-xs font-bold flex items-center gap-1 w-fit">
            <Clock className="w-3.5 h-3.5" /> Pending
          </span>
        );
      case 'cancelled':
        return (
          <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 text-xs font-bold flex items-center gap-1 w-fit">
            <XCircle className="w-3.5 h-3.5" /> Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">

      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-espresso-900 p-5 rounded-3xl border border-cafe-200 dark:border-espresso-800 shadow-md">
        
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-espresso-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reservation ID, guest name..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-cafe-50 dark:bg-espresso-950 text-sm text-espresso-900 dark:text-white border border-cafe-200 dark:border-espresso-800 focus:outline-none focus:ring-2 focus:ring-cafe-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {[
            { id: 'all', label: 'All' },
            { id: 'confirmed', label: 'Confirmed' },
            { id: 'pending', label: 'Pending' },
            { id: 'cancelled', label: 'Cancelled' }
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setStatusFilter(opt.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                statusFilter === opt.id
                  ? 'bg-espresso-900 dark:bg-white text-white dark:text-espresso-950 border-transparent shadow'
                  : 'bg-cafe-50 dark:bg-espresso-950 text-espresso-700 dark:text-cafe-300 border-cafe-200 dark:border-espresso-800 hover:bg-cafe-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs text-espresso-500 dark:text-cafe-400 px-1">
        Showing <strong>{filteredReservations.length}</strong> reservations
      </div>

      {/* Reservations Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredReservations.length > 0 ? filteredReservations.map(res => (
          <div
            key={res.id}
            className="p-5 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cafe-100 dark:bg-espresso-950 text-cafe-600 dark:text-cafe-400">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-espresso-950 dark:text-white">
                    #{res.id}
                  </h3>
                  <span className="text-[11px] text-espresso-500 dark:text-cafe-400">
                    Booked on {new Date(res.createdAt).toLocaleDateString([], { dateStyle: 'medium' })}
                  </span>
                </div>
              </div>
              {getStatusBadge(res.status)}
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs text-espresso-700 dark:text-cafe-300 pt-3 border-t border-cafe-100 dark:border-espresso-800">
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-cafe-500 shrink-0" />
                <span className="font-semibold">{res.customerName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cafe-500 shrink-0" />
                <span>{res.customerPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cafe-500 shrink-0" />
                <span className="truncate">{res.customerEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-cafe-500 shrink-0" />
                <span className="font-semibold">{res.guests} Guests</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarCheck className="w-3.5 h-3.5 text-amberGold shrink-0" />
                <span className="font-bold text-espresso-900 dark:text-white">{res.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-amberGold shrink-0" />
                <span className="font-bold text-espresso-900 dark:text-white">{res.time}</span>
              </div>
              <div className="flex items-center gap-2 col-span-2">
                <Armchair className="w-3.5 h-3.5 text-cafe-500 shrink-0" />
                <span>Seating: <strong>{res.seatingPreference}</strong></span>
              </div>
              {res.specialRequests && (
                <div className="flex items-start gap-2 col-span-2 pt-1 border-t border-cafe-100 dark:border-espresso-800">
                  <MessageSquare className="w-3.5 h-3.5 text-cafe-500 shrink-0 mt-0.5" />
                  <span className="italic text-espresso-500 dark:text-cafe-400">"{res.specialRequests}"</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {res.status !== 'cancelled' && (
              <div className="flex items-center gap-2 pt-2 border-t border-cafe-100 dark:border-espresso-800">
                {res.status === 'pending' && (
                  <button
                    onClick={() => {
                      void updateReservationStatus(res.id, 'confirmed');
                    }}
                    className="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1 hover:bg-emerald-700 active:scale-95 transition-all"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Confirm Booking
                  </button>
                )}
                <button
                  onClick={() => {
                    void updateReservationStatus(res.id, 'cancelled');
                  }}
                  className="flex-1 py-2 rounded-xl bg-rose-500/10 text-rose-500 font-bold text-xs border border-rose-500/30 hover:bg-rose-500 hover:text-white transition-colors flex items-center justify-center gap-1"
                >
                  <XCircle className="w-3.5 h-3.5" /> Cancel Reservation
                </button>
              </div>
            )}

          </div>
        )) : (
          <div className="col-span-2 text-center py-16 bg-white dark:bg-espresso-900 rounded-3xl border border-cafe-200 dark:border-espresso-800">
            <CalendarCheck className="w-12 h-12 text-cafe-300 dark:text-espresso-700 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-espresso-900 dark:text-white font-serif">No Reservations Found</h3>
            <p className="text-xs text-espresso-500 dark:text-cafe-400 mt-1">Adjust filters or wait for new bookings.</p>
          </div>
        )}
      </div>
    </div>
  );
};
