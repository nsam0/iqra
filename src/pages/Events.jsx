import React from 'react';
import { Calendar, ExternalLink, ArrowRight, MessageSquare } from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
import { VERIFIED_INFO, EVENTS_DATA } from '../data/content';
import { PlaceholderBadge } from '../components/PlaceholderBadge';
import { SEO } from '../components/SEO';

export const Events = () => {
  return (
    <div className="space-y-0">
      <SEO 
        title="Events & News | School Activities & Highlights"
        description="Stay updated with school activities, Sports Tournaments, Educational Trips, PTMs, and Prize Distribution ceremonies at IQRA Public School Meerut."
      />

      {/* HEADER HERO */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/20 border border-brand-red/40 text-brand-red-light text-xs font-semibold uppercase tracking-wider">
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>School News & Events</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white">
            School Life & Celebrations
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            Highlighting co-curricular events, sports, PTMs, and student recognitions at IQRA Public School Meerut.
          </p>
        </div>
      </section>

      {/* EVENTS FEED SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-6">
            <div>
              <h2 className="font-heading text-3xl font-extrabold text-slate-900">
                Recent & Upcoming Activities
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Mirrored from our official school event categories.
              </p>
            </div>

            <a
              href={VERIFIED_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Live Updates on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EVENTS_DATA.map((event) => (
              <div 
                key={event.id}
                className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute top-4 right-4">
                    <PlaceholderBadge text="Sample Event Post" />
                  </div>
                  <div className="absolute bottom-4 left-4 bg-slate-900/90 text-white text-xs px-3 py-1.5 rounded-lg border border-slate-700 font-medium">
                    Category: {event.category}
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-center text-xs text-slate-500 font-semibold">
                    <span className="flex items-center gap-1.5 text-brand-red">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </span>
                    <span>IQRA Public School Meerut</span>
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-slate-900">
                    {event.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {event.description}
                  </p>

                  <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                    <a
                      href={VERIFIED_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <PlaceholderBadge text="To be updated" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Events;
