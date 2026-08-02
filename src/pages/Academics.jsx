import React from 'react';
import { 
  BookOpen, Sparkles, GraduationCap, CheckCircle2, Laptop, Bus, 
  Trophy, Shield, Monitor, Layers, ArrowRight, MessageSquare 
} from 'lucide-react';
import { 
  VERIFIED_INFO, ACADEMIC_DIVISIONS, ISLAMIC_EDUCATION_HIGHLIGHTS, FACILITIES 
} from '../data/content';
import { PlaceholderBadge } from '../components/PlaceholderBadge';
import { SEO } from '../components/SEO';

export const Academics = () => {
  return (
    <div className="space-y-0">
      <SEO 
        title="Academics | CBSE Curriculum & Islamic Education"
        description="Comprehensive academic overview of IQRA Public School Meerut. CBSE curriculum from Nursery to XII integrated with Nazra Quran & Deeniayat."
      />

      {/* HEADER HERO */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/20 border border-brand-red/40 text-brand-red-light text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Academic Curriculum</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white">
            CBSE Standards & Islamic Learning
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            Empowering intellect, fostering scientific curiosity, and instilling noble character.
          </p>
        </div>
      </section>

      {/* ISLAMIC EDUCATION SPOTLIGHT (VERIFIED POSITIONING) */}
      <section className="py-16 bg-gradient-to-br from-amber-50 via-white to-red-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Core Pillar</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
              Islamic Education Program
            </h2>
            <p className="text-slate-700 text-base">
              A foundational element of IQRA Public School's educational identity in Meerut:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ISLAMIC_EDUCATION_HIGHLIGHTS.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-amber-200/80 shadow-md space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-sm font-heading">
                  0{idx + 1}
                </div>
                <h3 className="font-heading text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* GRADE-WISE ACADEMIC STRUCTURE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
              <Layers className="w-4 h-4" />
              <span>Nursery to Class XII</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
              Grade-Wise Learning Pathways
            </h2>
            <p className="text-slate-600 text-sm">
              Structured progressive education aligning with CBSE pattern benchmarks.
            </p>
          </div>

          <div className="space-y-8">
            {ACADEMIC_DIVISIONS.map((division, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-xl transition-all grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-4 space-y-2 border-b lg:border-b-0 lg:border-r border-slate-200 pb-4 lg:pb-0 lg:pr-6">
                  <span className="text-xs font-bold text-brand-red uppercase tracking-wider">{division.grades}</span>
                  <h3 className="font-heading text-2xl font-bold text-slate-900">{division.title}</h3>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {division.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {division.highlights.map((h, hIdx) => (
                      <span key={hIdx} className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FACILITIES PLACEHOLDERS SECTION */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
              <Laptop className="w-4 h-4" />
              <span>Infrastructure</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
              Campus Facilities
            </h2>
            <div className="flex justify-center">
              <PlaceholderBadge text="Facility specifications to be confirmed by school" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((facility, idx) => {
              const IconComponent = facility.icon === 'Laptop' ? Laptop :
                                   facility.icon === 'BookOpen' ? BookOpen :
                                   facility.icon === 'Trophy' ? Trophy :
                                   facility.icon === 'Bus' ? Bus :
                                   facility.icon === 'Monitor' ? Monitor : Shield;
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-xs flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-brand-red" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-slate-900">{facility.title}</h3>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <PlaceholderBadge text={facility.status} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-6">
            <a
              href={VERIFIED_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3.5 px-6 rounded-xl text-sm shadow-md transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Enquire About Facilities & Admissions</span>
            </a>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Academics;
