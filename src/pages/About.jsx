import React from 'react';
import { 
  BookOpen, HeartHandshake, Compass, CheckCircle2, ShieldCheck, 
  Sparkles, Award, MapPin, MessageSquare 
} from 'lucide-react';
import { VERIFIED_INFO, PRINCIPAL_MESSAGE } from '../data/content';
import { PlaceholderBadge } from '../components/PlaceholderBadge';
import { SEO } from '../components/SEO';

export const About = () => {
  return (
    <div className="space-y-0">
      <SEO 
        title="About Us | School Background & Philosophy"
        description="Learn about IQRA Public School in Sector 12, Shastri Nagar, Meerut. We blend CBSE modern education with Islamic moral principles."
      />

      {/* PAGE HEADER HERO */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/20 border border-brand-red/40 text-brand-red-light text-xs font-semibold uppercase tracking-wider">
            <span>About IQRA Public School</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white">
            Nurturing Knowledge & Islamic Values
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            Located in Shastri Nagar, Meerut, providing holistic education from Nursery to Class XII under CBSE guidelines.
          </p>
        </div>
      </section>

      {/* MAIN SCHOOL INTRODUCTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
                <BookOpen className="w-4 h-4" />
                <span>School Overview</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Our Educational Philosophy
              </h2>

              <p className="text-slate-700 leading-relaxed text-base">
                <strong>IQRA Public School</strong> is a premier educational institution situated at Sector 12, Shastri Nagar, Near RTO Road, Meerut, Uttar Pradesh. Our core motto and positioning line — <span className="text-brand-red font-bold">"Modern education with Islamic education"</span> — encapsulates our commitment to developing well-rounded individuals.
              </p>

              <p className="text-slate-700 leading-relaxed text-base">
                We follow the CBSE pattern curriculum, catering to students from Nursery all the way up to Class XII. Beyond traditional academic subjects like Science, Mathematics, English, and Social Studies, we integrate Nazra Quran, Deeniayat, and moral education into our daily academic routine.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-red" />
                    <span>CBSE Pattern Academics</span>
                  </div>
                  <p className="text-xs text-slate-600">Structured grade-wise learning with regular evaluations.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-red" />
                    <span>Islamic Education</span>
                  </div>
                  <p className="text-xs text-slate-600">Nazra Quran, essential Duas, and moral character building.</p>
                </div>
              </div>
            </div>

            {/* School History / Est Year Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-2xl border border-slate-800">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                  <img src="/logo.png" alt="IQRA Logo" className="w-12 h-12 bg-white rounded-full p-1" />
                  <div>
                    <h3 className="font-heading font-bold text-lg text-white">IQRA Public School</h3>
                    <p className="text-xs text-slate-400">Sector 12, Shastri Nagar, Meerut</p>
                  </div>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-slate-800">
                    <span className="text-slate-400">School Founding Year</span>
                    <PlaceholderBadge text="To be updated" />
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-800">
                    <span className="text-slate-400">Curriculum Framework</span>
                    <span className="font-semibold text-white">CBSE Pattern</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-800">
                    <span className="text-slate-400">Grades Supported</span>
                    <span className="font-semibold text-white">Nursery to Class XII</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-slate-400">Location</span>
                    <span className="font-semibold text-white">Shastri Nagar, Meerut</span>
                  </div>
                </div>

                <a
                  href={VERIFIED_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Enquire Admission Details</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PRINCIPAL'S MESSAGE SECTION */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
              <HeartHandshake className="w-4 h-4" />
              <span>Leadership Desk</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
              Message from the Principal
            </h2>
            <div className="flex justify-center">
              <PlaceholderBadge text={PRINCIPAL_MESSAGE.placeholderNotice} />
            </div>
          </div>

          <div className="bg-white p-8 lg:p-12 rounded-3xl shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Principal Photo Placeholder */}
            <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
              <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-brand-red shadow-lg bg-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=500&q=80" 
                  alt="Principal Placeholder" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center">
                  <span className="bg-slate-900/90 text-white text-[10px] px-2 py-1 rounded">Placeholder Photo</span>
                </div>
              </div>

              <div>
                <h3 className="font-heading font-bold text-lg text-slate-900">Principal</h3>
                <p className="text-xs text-slate-500">IQRA Public School, Meerut</p>
                <PlaceholderBadge text="Official photo & name to be updated" className="mt-2" />
              </div>
            </div>

            {/* Principal Message Text */}
            <div className="lg:col-span-8 space-y-4 text-slate-700 border-l-0 lg:border-l lg:border-slate-200 lg:pl-8">
              <div className="text-brand-red font-serif text-5xl leading-none">“</div>
              <p className="text-base sm:text-lg leading-relaxed italic">
                {PRINCIPAL_MESSAGE.sampleText}
              </p>
              <div className="pt-4 flex items-center gap-2 text-xs text-amber-700 font-semibold bg-amber-50 px-3.5 py-2 rounded-lg border border-amber-200">
                <span>Note: This is sample placeholder text to demonstrate layout. The school principal's actual statement will replace this.</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Our Mission Card */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 space-y-4 relative">
              <div className="w-12 h-12 rounded-xl bg-brand-red text-white flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-2xl font-bold text-slate-900">Our Mission</h3>
                <PlaceholderBadge text="Sample copy — subject to school edit" />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                To provide accessible, high-quality CBSE education integrated with Islamic moral teachings, fostering critical thinking, discipline, and emotional well-being so every child becomes an exemplary scholar and upright citizen.
              </p>
            </div>

            {/* Our Vision Card */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 space-y-4 relative">
              <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-2xl font-bold text-slate-900">Our Vision</h3>
                <PlaceholderBadge text="Sample copy — subject to school edit" />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                To stand as a leading center of learning in Meerut where traditional Islamic values and modern academic excellence thrive in perfect harmony, empowering students to lead with knowledge, empathy, and integrity.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verified Positioning</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold">
              Our Core Pillars
            </h2>
            <p className="text-slate-300 text-sm">
              The fundamental principles guiding IQRA Public School.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
              <div className="text-brand-red font-bold text-lg">1. Academic Excellence</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Strict alignment with CBSE pattern learning standards, preparing students thoroughly for board examinations and higher studies.
              </p>
            </div>

            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
              <div className="text-amber-400 font-bold text-lg">2. Islamic Education & Ethics</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Nazra Quran, Deeniayat, and moral grounding embedded directly into daily learning routines to build upright character.
              </p>
            </div>

            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
              <div className="text-emerald-400 font-bold text-lg">3. Community & Respect</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Creating a safe, disciplined, and inclusive environment rooted in Shastri Nagar, Meerut, where students learn mutual respect.
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default About;
