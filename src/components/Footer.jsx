import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageSquare, ExternalLink, ArrowRight, ShieldCheck } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { VERIFIED_INFO } from '../data/content';
import { PlaceholderBadge } from './PlaceholderBadge';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t-4 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Column 1: School Identity & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/logo.png" 
                alt="IQRA Public School Emblem Logo" 
                className="h-16 w-16 object-contain bg-white rounded-full p-1 border-2 border-brand-red"
              />
              <div>
                <h3 className="font-heading text-xl font-bold text-white tracking-wide">
                  IQRA PUBLIC SCHOOL
                </h3>
                <p className="text-xs text-brand-red font-semibold uppercase tracking-wider">
                  CBSE Pattern • Meerut
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed italic border-l-2 border-brand-red pl-3">
              "{VERIFIED_INFO.tagline}"
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={VERIFIED_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-pink-950/40 text-pink-300 border border-pink-800/40 text-xs font-semibold hover:bg-pink-900/50 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-pink-400" />
                <span>Instagram: {VERIFIED_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'Home', path: '/' },
                { name: 'About School', path: '/about' },
                { name: 'Admissions Process', path: '/admissions' },
                { name: 'Academic Curriculum', path: '/academics' },
                { name: 'Photo Gallery', path: '/gallery' },
                { name: 'School Events & News', path: '/events' },
                { name: 'Contact & Location', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <Link 
                    to={item.path} 
                    className="hover:text-brand-red transition-colors flex items-center gap-1.5 text-slate-400"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-brand-red" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Admission Desk */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">
              Admission Office
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-snug">
                  {VERIFIED_INFO.address}
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 font-medium">Admission Enquiry Line</div>
                  <a 
                    href={`tel:${VERIFIED_INFO.rawPhone}`} 
                    className="text-white font-bold hover:text-brand-red transition-colors text-base"
                  >
                    {VERIFIED_INFO.phoneFormatted}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                <a 
                  href={VERIFIED_INFO.whatsappUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 font-semibold hover:underline flex items-center gap-1 text-sm"
                >
                  <span>Chat on WhatsApp</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Location Map Embed & Office Hours */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">
              Google Maps Location
            </h4>
            <div className="space-y-3">
              <div className="h-32 w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-900 relative group">
                <iframe
                  title="IQRA Public School Map"
                  src={VERIFIED_INFO.embedMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                ></iframe>
              </div>

              <a
                href={VERIFIED_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold py-2 px-3 rounded-lg text-slate-300 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-brand-red" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <div className="pt-2">
                <div className="text-xs text-slate-400 flex items-center justify-between">
                  <span>School Office Hours:</span>
                  <PlaceholderBadge text="To be confirmed" />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} IQRA Public School, Sector 12 Shastri Nagar, Meerut. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-brand-red" />
              <span>CBSE Pattern • Nursery to Class XII</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
