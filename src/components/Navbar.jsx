import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare, GraduationCap } from 'lucide-react';
import { VERIFIED_INFO } from '../data/content';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Academics', path: '/academics' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Events', path: '/events' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Emergency / Contact Utility Bar */}
      <div className="bg-slate-950 text-white text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Admissions Open (Nursery to Class XII)
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-300">CBSE Pattern • Sector 12, Shastri Nagar, Meerut</span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href={`tel:${VERIFIED_INFO.rawPhone}`} 
              className="flex items-center gap-1.5 hover:text-brand-red transition-colors text-slate-300 font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-brand-red" />
              <span>Enquiry: {VERIFIED_INFO.phoneFormatted}</span>
            </a>
            <a 
              href={VERIFIED_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1 hover:text-pink-400 transition-colors text-slate-400"
            >
              <span>{VERIFIED_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* School Emblem Logo & Title */}
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src="/logo.png" 
                alt="IQRA Public School Logo" 
                className="h-14 w-14 object-contain group-hover:scale-105 transition-transform duration-200"
              />
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 leading-tight tracking-tight group-hover:text-brand-red transition-colors">
                  IQRA PUBLIC SCHOOL
                </span>
                <span className="text-xs font-semibold text-brand-red tracking-wide uppercase flex items-center gap-1">
                  <span>MEERUT</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-600 font-medium lowercase">CBSE Pattern</span>
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive(link.path)
                      ? 'text-brand-red bg-brand-red-light font-semibold'
                      : 'text-slate-700 hover:text-brand-red hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={VERIFIED_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition-all hover:shadow-md"
              >
                <MessageSquare className="w-4 h-4 fill-white/20" />
                <span>WhatsApp</span>
              </a>

              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md hover:shadow-lg transition-all transform active:scale-95"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Enquire Now</span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={VERIFIED_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 text-white p-2 rounded-lg text-xs font-semibold flex items-center gap-1"
                aria-label="Chat on WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-7 h-7 text-brand-red" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                    isActive(link.path)
                      ? 'text-brand-red bg-brand-red-light'
                      : 'text-slate-800 hover:bg-slate-50 hover:text-brand-red'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <Link
                to="/admissions"
                onClick={() => setIsOpen(false)}
                className="w-full text-center bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3 px-4 rounded-lg shadow-md flex items-center justify-center gap-2"
              >
                <GraduationCap className="w-5 h-5" />
                <span>Apply for Admission</span>
              </Link>
              
              <a
                href={`tel:${VERIFIED_INFO.rawPhone}`}
                className="w-full text-center bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-brand-red" />
                <span>Call {VERIFIED_INFO.phoneFormatted}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
