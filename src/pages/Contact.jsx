import React, { useState } from 'react';
import { 
  MapPin, Phone, MessageSquare, Clock, 
  Send, ExternalLink, ShieldCheck, Mail 
} from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
import { VERIFIED_INFO } from '../data/content';
import { PlaceholderBadge } from '../components/PlaceholderBadge';
import { SEO } from '../components/SEO';

export const Contact = () => {
  const [contactData, setContactData] = useState({
    name: '',
    phone: '',
    subject: 'Admission Query',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedText = `Hello IQRA Public School,
New Contact Enquiry from Website:

*Name:* ${contactData.name}
*Phone:* ${contactData.phone}
*Subject:* ${contactData.subject}
*Message:* ${contactData.message}`;

    const waUrl = `https://wa.me/${VERIFIED_INFO.rawPhone}?text=${encodeURIComponent(formattedText)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="space-y-0">
      <SEO 
        title="Contact Us | Address, Map & Helpline"
        description="Contact IQRA Public School in Sector 12, Shastri Nagar, Meerut (UP). Phone: +91 75204 75796, WhatsApp enquiry & embedded Google Map."
      />

      {/* HEADER HERO */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/20 border border-brand-red/40 text-brand-red-light text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>School Location & Contact</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white">
            Get in Touch With Us
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            We are here to answer all your admission and academic questions.
          </p>
        </div>
      </section>

      {/* VERIFIED CARDS & CONTACT FORM */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: Contact Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Address Card */}
              <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-4 shadow-xl border border-slate-800">
                <div className="w-12 h-12 rounded-2xl bg-brand-red text-white flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl font-bold">School Address</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {VERIFIED_INFO.address}
                </p>
                <div className="pt-2">
                  <a
                    href={VERIFIED_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:underline"
                  >
                    <span>Open in Google Maps App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Phone & WhatsApp Card */}
              <div className="bg-slate-50 p-8 rounded-3xl space-y-6 border border-slate-200 shadow-md">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">Admission Enquiry Line</div>
                      <a href={`tel:${VERIFIED_INFO.rawPhone}`} className="text-xl font-bold text-slate-900 hover:text-brand-red">
                        {VERIFIED_INFO.phoneFormatted}
                      </a>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col gap-3">
                    <a
                      href={`tel:${VERIFIED_INFO.rawPhone}`}
                      className="w-full inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3.5 px-4 rounded-xl text-sm shadow-md transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Click to Call Helpline</span>
                    </a>

                    <a
                      href={VERIFIED_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-sm shadow-md transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Chat Directly on WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <div className="flex justify-between items-center text-xs text-slate-600">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>Office Working Hours:</span>
                    </span>
                    <PlaceholderBadge text="To be updated" />
                  </div>

                  <div className="flex justify-between items-center text-xs text-slate-600">
                    <span className="flex items-center gap-1">
                      <InstagramIcon className="w-4 h-4 text-pink-600" />
                      <span>Official Instagram:</span>
                    </span>
                    <a href={VERIFIED_INFO.instagramUrl} target="_blank" rel="noreferrer" className="font-bold text-pink-600 hover:underline">
                      {VERIFIED_INFO.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7 bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
                  <Mail className="w-4 h-4" />
                  <span>Send a Direct Message</span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Contact Form
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Fill out the form below. Submitting will send your query straight to our WhatsApp office phone.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-red bg-white text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Enter mobile number"
                      value={contactData.phone}
                      onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-red bg-white text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Subject
                    </label>
                    <select
                      value={contactData.subject}
                      onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-red bg-white text-sm font-medium"
                    >
                      <option value="Admission Query">Admission Query</option>
                      <option value="Fee Structure Enquiry">Fee Structure Enquiry</option>
                      <option value="Campus Visit Request">Campus Visit Request</option>
                      <option value="General Information">General Information</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Your Message / Question *
                  </label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Write your query here..."
                    value={contactData.message}
                    onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-red bg-white text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-brand-red text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-base"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message via WhatsApp</span>
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* EMBEDDED GOOGLE MAP SECTION */}
      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Interactive Google Maps Location
            </h2>
            <p className="text-xs text-slate-600">
              IQRA Public School • Sector 12, Shastri Nagar, Near RTO Road, Meerut, Uttar Pradesh – 250004
            </p>
          </div>

          <div className="h-96 w-full rounded-3xl overflow-hidden shadow-xl border-2 border-white relative">
            <iframe
              title="IQRA Public School Location Map"
              src={VERIFIED_INFO.embedMapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
