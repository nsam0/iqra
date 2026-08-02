import React, { useState } from 'react';
import { 
  GraduationCap, CheckCircle2, MessageSquare, Phone, Send, 
  HelpCircle, FileText, Calendar, ArrowRight, ShieldCheck 
} from 'lucide-react';
import { VERIFIED_INFO } from '../data/content';
import { PlaceholderBadge } from '../components/PlaceholderBadge';
import { SEO } from '../components/SEO';

export const Admissions = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    childName: '',
    grade: 'Nursery',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Construct formatted WhatsApp message payload
    const textMessage = `Hello IQRA Public School Admission Desk,
I would like to enquire about admission for my child.

*Parent Name:* ${formData.parentName}
*Phone Number:* ${formData.phone}
*Child's Name:* ${formData.childName || 'N/A'}
*Grade Interested:* ${formData.grade}
*Additional Message:* ${formData.message || 'None'}

Please provide me with the details. Thank you!`;

    const encodedText = encodeURIComponent(textMessage);
    const whatsappLink = `https://wa.me/${VERIFIED_INFO.rawPhone}?text=${encodedText}`;
    
    window.open(whatsappLink, '_blank');
  };

  return (
    <div className="space-y-0">
      <SEO 
        title="Admissions | Apply for Nursery to Class XII"
        description="Enquire about admissions at IQRA Public School, Sector 12, Shastri Nagar, Meerut. Simple WhatsApp enquiry form & process guidelines."
      />

      {/* HEADER HERO */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/20 border border-brand-red/40 text-brand-red-light text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4 text-amber-400" />
            <span>Admissions Open (Nursery to Class XII)</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white">
            Join the IQRA Public School Family
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            Empower your child with modern CBSE education rooted in timeless Islamic ethics.
          </p>
        </div>
      </section>

      {/* ENQUIRY FORM & GRADES OFFERED GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: Interactive WhatsApp Admission Enquiry Form */}
            <div className="lg:col-span-7 bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
                  <Send className="w-4 h-4" />
                  <span>Online Admission Form</span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Enquire for Admission
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Fill in your details below to connect directly with our Admission Desk on WhatsApp (+91 75204 75796).
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      required
                      placeholder="e.g. Mohammad Ali"
                      value={formData.parentName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-red bg-white text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Contact Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-red bg-white text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Child's Name (Optional)
                    </label>
                    <input
                      type="text"
                      name="childName"
                      placeholder="e.g. Zayd"
                      value={formData.childName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-red bg-white text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Grade Interested In *
                    </label>
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-red bg-white text-sm font-medium text-slate-800"
                    >
                      <option value="Nursery">Nursery</option>
                      <option value="LKG / UKG">LKG / UKG</option>
                      <option value="Class I - V (Primary)">Class I - V (Primary)</option>
                      <option value="Class VI - VIII (Middle)">Class VI - VIII (Middle)</option>
                      <option value="Class IX - X (Secondary)">Class IX - X (Secondary)</option>
                      <option value="Class XI - XII (Senior Secondary)">Class XI - XII (Senior Secondary)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Specific Questions / Message
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    placeholder="Ask about admission dates, documents, or school timings..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-red bg-white text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-base"
                >
                  <MessageSquare className="w-5 h-5 fill-white/20" />
                  <span>Submit & Chat on WhatsApp</span>
                </button>
              </form>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Direct WhatsApp enquiry connects immediately with Admission Phone: <strong>+91 75204 75796</strong>.</span>
              </div>
            </div>

            {/* Right: Grades Offered & Verification Info */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-xl border border-slate-800">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-brand-red uppercase tracking-wider">Verified Details</span>
                  <h3 className="font-heading text-2xl font-bold">Grades Offered</h3>
                  <p className="text-sm text-slate-300">
                    IQRA Public School accepts admissions across all school stages:
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {[
                    { title: "Pre-Primary", grades: "Nursery, LKG, UKG" },
                    { title: "Primary School", grades: "Class I to Class V" },
                    { title: "Middle School", grades: "Class VI to Class VIII" },
                    { title: "Secondary School", grades: "Class IX & Class X" },
                    { title: "Senior Secondary", grades: "Class XI & Class XII" },
                  ].map((stage, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-slate-800 border border-slate-700">
                      <span className="font-bold text-white text-sm">{stage.title}</span>
                      <span className="text-xs font-medium text-amber-400">{stage.grades}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Curriculum Alignment</span>
                  <span className="font-bold text-emerald-400">CBSE Pattern</span>
                </div>
              </div>

              {/* Admission Helpline Quick Call */}
              <div className="bg-brand-red text-white p-6 rounded-3xl shadow-lg space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/10 rounded-2xl">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-red-100 uppercase font-semibold">Admission Helpline</div>
                    <a href={`tel:${VERIFIED_INFO.rawPhone}`} className="text-xl font-black hover:underline">
                      {VERIFIED_INFO.phoneFormatted}
                    </a>
                  </div>
                </div>
                <p className="text-xs text-red-100">
                  Call directly for urgent admission inquiries, campus visit scheduling, or prospectus requests.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ADMISSION PROCESS STEPS */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
              <FileText className="w-4 h-4" />
              <span>Step-by-Step Procedure</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
              Admission Process
            </h2>
            <div className="flex justify-center">
              <PlaceholderBadge text="Standard CBSE steps — to be confirmed by school" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Enquiry & Registration", desc: "Submit an online enquiry via WhatsApp/Call or visit the school office in Shastri Nagar." },
              { step: "02", title: "Campus Interaction", desc: "Informal interaction for pre-primary or baseline assessment for primary & secondary grades." },
              { step: "03", title: "Document Submission", desc: "Submit birth certificate, transfer certificate (TC), previous report cards, and photographs." },
              { step: "04", title: "Fee Payment & Seat Lock", desc: "Complete admission fee payment to confirm student enrollment for the academic session." }
            ].map((s, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 shadow-xs">
                <div className="text-3xl font-black text-brand-red font-heading">{s.step}</div>
                <h3 className="font-bold text-slate-900 text-base">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FEE STRUCTURE SECTION (PLACEHOLDER TABLE) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <h2 className="font-heading text-3xl font-extrabold text-slate-900">
                Fee Structure
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Official fee breakdown for Nursery to Class XII.
              </p>
            </div>
            <PlaceholderBadge text="To be updated by the school" className="text-sm px-3 py-1.5" />
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 text-center space-y-4 shadow-inner">
            <div className="w-16 h-16 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center mx-auto">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="font-heading text-xl font-bold text-slate-900">
              Fee Schedule Pending School Publication
            </h3>
            <p className="text-slate-600 text-sm max-w-xl mx-auto leading-relaxed">
              In accordance with our strict verified data guidelines, exact fee details for the upcoming academic session are awaiting official school release. Please call or WhatsApp our admission desk for current fee figures.
            </p>
            <div>
              <a
                href={VERIFIED_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-brand-red text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Request Fee Details on WhatsApp</span>
              </a>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Admissions;
