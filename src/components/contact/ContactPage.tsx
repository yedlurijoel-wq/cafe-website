import React, { useState } from 'react';
import { useCafe } from '../../context/CafeContext';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  Sparkles,
  Navigation
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { showToast } = useCafe();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Your message has been sent to CafeConnect management!', 'success');
  };

  return (
    <section className="py-12 bg-cafe-50 dark:bg-espresso-950 transition-colors min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cafe-200/80 dark:bg-espresso-800 text-cafe-800 dark:text-cafe-200 text-xs font-bold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5 text-amberGold" />
            <span>Get In Touch</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-espresso-950 dark:text-white">
            We'd Love to Hear From You
          </h1>
          <p className="text-espresso-700 dark:text-cafe-300 text-sm sm:text-base">
            Have questions about catering, private events, feedback, or table availability? Drop us a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-md space-y-4">
              <h3 className="font-serif text-xl font-bold text-espresso-950 dark:text-white mb-2">
                Cafe Information
              </h3>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amberGold shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-sm text-espresso-900 dark:text-white">Address</h4>
                  <p className="text-xs text-espresso-600 dark:text-cafe-300">
                    42 Boulevard Artisanal Lane, Indiranagar, Bengaluru - 560038
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Phone className="w-5 h-5 text-amberGold shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-espresso-900 dark:text-white">Phone</h4>
                  <p className="text-xs text-espresso-600 dark:text-cafe-300">+91 (80) 4567 8900</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Mail className="w-5 h-5 text-amberGold shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-espresso-900 dark:text-white">Email</h4>
                  <p className="text-xs text-espresso-600 dark:text-cafe-300">hello@cafeconnect.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-cafe-100 dark:border-espresso-800">
                <Clock className="w-5 h-5 text-amberGold shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-sm text-espresso-900 dark:text-white">Opening Hours</h4>
                  <p className="text-xs text-espresso-600 dark:text-cafe-300">Mon - Fri: 8:00 AM - 10:00 PM</p>
                  <p className="text-xs text-espresso-600 dark:text-cafe-300">Sat - Sun: 8:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>

            {/* Interactive Map Visual Mockup */}
            <div className="rounded-3xl overflow-hidden border border-cafe-200 dark:border-espresso-800 shadow-md relative h-64 bg-slate-900 text-white flex flex-col justify-end p-6">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-60"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80')` }}
              />
              <div className="relative z-10 space-y-2 bg-espresso-950/90 p-4 rounded-2xl backdrop-blur-md border border-white/20">
                <div className="flex items-center gap-2 text-xs font-bold text-amberGold">
                  <Navigation className="w-4 h-4 animate-bounce" />
                  <span>CafeConnect Indiranagar</span>
                </div>
                <p className="text-xs text-cafe-200">Near 100ft Road Metro • Valet Parking Available</p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-espresso-900 border border-cafe-200 dark:border-espresso-800 shadow-xl">
              
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
                  <h3 className="font-serif text-2xl font-bold text-espresso-950 dark:text-white">Message Sent!</h3>
                  <p className="text-xs text-espresso-600 dark:text-cafe-300 max-w-sm mx-auto">
                    Thank you for reaching out. Our team will respond to your email within 2 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="px-6 py-2.5 rounded-xl bg-cafe-600 text-white text-xs font-bold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-serif text-2xl font-bold text-espresso-950 dark:text-white mb-2">
                    Send Us a Message
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Feedback / Catering Inquiry / Reservation Query"
                      className="w-full px-4 py-3 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-espresso-700 dark:text-cafe-300 mb-1">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your query or message here..."
                      className="w-full p-4 rounded-xl bg-cafe-50 dark:bg-espresso-950 border border-cafe-200 dark:border-espresso-800 text-sm text-espresso-900 dark:text-white focus:ring-2 focus:ring-cafe-500 focus:outline-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-cafe-600 to-amberGold hover:from-cafe-700 hover:to-amber-600 text-white font-bold text-sm shadow-warm-glow flex items-center justify-center gap-2 transition-transform active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Message</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
