import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, GraduationCap, ShieldCheck, Users, MessageSquare, Phone, 
  ArrowRight, CheckCircle2, Award, Heart, Sparkles, MapPin 
} from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
import { 
  VERIFIED_INFO, QUICK_STATS, WHY_CHOOSE_US, SAMPLE_TESTIMONIALS, 
  GALLERY_ITEMS, INSTAGRAM_HIGHLIGHT_CATEGORIES 
} from '../data/content';
import { PlaceholderBadge } from '../components/PlaceholderBadge';
import { SEO } from '../components/SEO';

export const Home = () => {
  return (
    <div className="space-y-0">
      <SEO 
        title="Home | Modern Education with Islamic Education"
        description="IQRA Public School in Sector 12, Shastri Nagar, Meerut offers quality CBSE pattern education from Nursery to Class XII integrated with Islamic values."
      />

      {/* HERO SECTION */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-20 lg:py-28">
        {/* Background Decorative Gradient & Graphic */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#C8102E_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-brand-red/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-red/20 border border-brand-red/40 text-brand-red-light text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>CBSE Pattern • Nursery to Class XII</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Welcome to <br />
                <span className="text-brand-red font-black">IQRA PUBLIC SCHOOL</span>
              </h1>

              <p className="text-xl sm:text-2xl font-medium text-amber-300 font-heading italic">
                "{VERIFIED_INFO.tagline}"
              </p>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Located in Sector 12, Shastri Nagar, Meerut. We nurture academic excellence and moral integrity by integrating modern CBSE learning with essential Islamic values.
              </p>

              {/* Action CTAs */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href={VERIFIED_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-4 rounded-xl font-bold text-base shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-5 h-5 fill-white/20" />
                  <span>Enquire Now (WhatsApp)</span>
                </a>

                <Link
                  to="/admissions"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-brand-red hover:bg-brand-red-dark text-white px-7 py-4 rounded-xl font-bold text-base shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  <GraduationCap className="w-5 h-5" />
                  <span>Apply for Admission</span>
                </Link>
              </div>

              {/* Quick Verified Contact Note */}
              <div className="pt-2 flex items-center justify-center lg:justify-start gap-2 text-xs text-slate-400">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Admission Enquiry Call: <strong className="text-white">{VERIFIED_INFO.phoneFormatted}</strong></span>
              </div>
            </div>

            {/* Hero Visual Card with School Logo & Badge */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md bg-gradient-to-b from-slate-800/90 to-slate-950/90 border border-slate-700/80 p-8 rounded-3xl shadow-2xl backdrop-blur-xl text-center space-y-6">
                
                {/* Official Emblem Logo */}
                <div className="relative inline-block">
                  <div className="w-40 h-40 mx-auto rounded-full bg-white p-3 shadow-xl border-4 border-brand-red flex items-center justify-center">
                    <img 
                      src="/logo.png" 
                      alt="IQRA Public School Crest Logo" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    Sector 12, Meerut
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-bold text-white">IQRA PUBLIC SCHOOL</h3>
                  <p className="text-xs text-slate-400 mt-1">Shastri Nagar, Near RTO Road, Meerut</p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-left pt-2 border-t border-slate-800">
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                    <div className="text-xs text-slate-400 font-medium">Board</div>
                    <div className="text-sm font-bold text-white">CBSE Pattern</div>
                  </div>
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                    <div className="text-xs text-slate-400 font-medium">Grades</div>
                    <div className="text-sm font-bold text-white">Nursery to XII</div>
                  </div>
                </div>

                <Link 
                  to="/contact" 
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 px-4 rounded-xl border border-slate-700 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-brand-red" />
                  <span>View Map & Contact Details</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* QUICK HIGHLIGHTS BAR */}
      <section className="bg-brand-red text-white py-6 shadow-md relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {QUICK_STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center p-2">
                <div className="text-xs text-red-100 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
                <div className="text-lg sm:text-xl font-bold text-white mt-1 flex items-center justify-center gap-1.5">
                  <span>{stat.value}</span>
                  {!stat.verified && (
                    <PlaceholderBadge text="To be updated" className="bg-red-900 text-red-100 border-red-700" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SNIPPET SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
                <BookOpen className="w-4 h-4" />
                <span>About Our School</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Educating Minds, Inspiring Ethics & Shaping Future Leaders
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                IQRA Public School, located in Sector 12, Shastri Nagar, Meerut, provides a comprehensive learning environment designed to nurture young minds from Nursery to Class XII. 
              </p>

              <p className="text-slate-600 text-base leading-relaxed">
                Our curriculum adheres strictly to the CBSE pattern while embedding an enriched Islamic education program that equips students with academic excellence, strong character, and ethical values required for modern life.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">Verified CBSE Pattern Education from Nursery through Class XII.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">Structured Nazra Quran, Deeniayat & Islamic Value Studies.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">Convenient Shastri Nagar location near RTO Road, Meerut.</span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-brand-red text-white px-6 py-3.5 rounded-xl font-bold text-sm transition-all shadow-md"
                >
                  <span>Read Full School Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* School Campus Photo Container */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 group">
                {/* PLACEHOLDER IMAGE: Neutral clean school building illustration */}
                <img 
                  src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1000&q=80" 
                  alt="IQRA Public School Building Preview" 
                  className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay Badge */}
                <div className="absolute top-4 right-4 bg-slate-900/90 text-white text-xs px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-1.5">
                  <PlaceholderBadge text="School photo to be updated" />
                </div>

                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-6 text-white">
                  <div className="font-heading text-lg font-bold">IQRA Public School Campus</div>
                  <div className="text-xs text-slate-300">Sector 12, Shastri Nagar, Meerut</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US CARDS */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
              <Award className="w-4 h-4" />
              <span>Why Parents Choose IPS</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
              A Strong Academic & Moral Foundation
            </h2>
            <p className="text-slate-600 text-base">
              Discover what makes IQRA Public School a trusted educational choice for families in Meerut.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_CHOOSE_US.map((item) => {
              const IconComponent = item.icon === 'BookOpen' ? BookOpen :
                                   item.icon === 'GraduationCap' ? GraduationCap :
                                   item.icon === 'Users' ? Users : ShieldCheck;
              return (
                <div 
                  key={item.id}
                  className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-red-light text-brand-red flex items-center justify-center group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-7 h-7" />
                    </div>

                    <h3 className="font-heading text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    {item.verified ? (
                      <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verified Offering
                      </span>
                    ) : (
                      <PlaceholderBadge text={item.placeholderText} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* GALLERY PREVIEW & INSTAGRAM TEASER */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-brand-red font-bold text-xs uppercase tracking-widest">
                <InstagramIcon className="w-4 h-4" />
                <span>Life at IQRA Public School</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
                Gallery & School Highlights
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Glimpses of sports tournaments, school trips, PTMs, and classroom activities.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={VERIFIED_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Follow {VERIFIED_INFO.instagramHandle} ({VERIFIED_INFO.instagramFollowers})</span>
              </a>

              <Link
                to="/gallery"
                className="inline-flex items-center gap-1 text-brand-red font-bold text-sm hover:underline"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Instagram Activity Categories Pill Bar */}
          <div className="flex flex-wrap gap-2">
            {INSTAGRAM_HIGHLIGHT_CATEGORIES.map((cat) => (
              <span key={cat.id} className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200">
                {cat.name}
              </span>
            ))}
          </div>

          {/* Gallery Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {GALLERY_ITEMS.slice(0, 3).map((item) => (
              <div 
                key={item.id} 
                className="group bg-slate-900 rounded-2xl overflow-hidden shadow-md border border-slate-200 flex flex-col justify-between"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <PlaceholderBadge text="Photo placeholder" />
                  </div>
                </div>

                <div className="p-6 bg-white space-y-2 flex-grow">
                  <div className="text-xs font-bold text-brand-red uppercase tracking-wider">
                    {item.category.toUpperCase()}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 group-hover:text-brand-red transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SAMPLE TESTIMONIALS SECTION */}
      <section className="py-20 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest">
              <Heart className="w-4 h-4" />
              <span>Parent Testimonials</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
              What Parents Say About Us
            </h2>
            <div className="flex justify-center">
              <PlaceholderBadge text="Sample testimonials — official feedback to be updated by school" className="bg-slate-800 text-slate-300 border-slate-700" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SAMPLE_TESTIMONIALS.map((t) => (
              <div 
                key={t.id}
                className="bg-slate-800/80 p-8 rounded-2xl border border-slate-700 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="text-amber-400 font-serif text-4xl leading-none">“</div>
                  <p className="text-sm text-slate-300 italic leading-relaxed">
                    {t.quote}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-700">
                  <div className="font-bold text-white text-sm">{t.author}</div>
                  <div className="text-xs text-slate-400">{t.location}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ADMISSION CTA BANNER */}
      <section className="py-16 bg-gradient-to-r from-brand-red to-brand-red-dark text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            Admissions Open for Academic Session
          </h2>
          <p className="text-lg text-red-100 max-w-2xl mx-auto font-medium">
            Enroll your child today at IQRA Public School, Sector 12, Shastri Nagar, Meerut. Nursery to Class XII.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href={VERIFIED_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-xl text-base shadow-xl transition-all"
            >
              <MessageSquare className="w-5 h-5 fill-white/20" />
              <span>Instant WhatsApp Enquiry</span>
            </a>

            <a
              href={`tel:${VERIFIED_INFO.rawPhone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-bold px-8 py-4 rounded-xl text-base shadow-xl transition-all"
            >
              <Phone className="w-5 h-5 text-brand-red" />
              <span>Call +91 75204 75796</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
