import React, { useState } from 'react';
import { Filter, Image as ImageIcon, ExternalLink, X, ZoomIn } from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
import { 
  VERIFIED_INFO, GALLERY_ITEMS, INSTAGRAM_HIGHLIGHT_CATEGORIES 
} from '../data/content';
import { PlaceholderBadge } from '../components/PlaceholderBadge';
import { SEO } from '../components/SEO';

export const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeModalImage, setActiveModalImage] = useState(null);

  const filteredItems = selectedCategory === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-0">
      <SEO 
        title="Photo Gallery | School Life & Events"
        description="Browse photos of Sports tournaments, Trips, PTMs, and Prize Distribution at IQRA Public School Meerut."
      />

      {/* HEADER HERO */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/20 border border-brand-red/40 text-brand-red-light text-xs font-semibold uppercase tracking-wider">
            <ImageIcon className="w-4 h-4 text-amber-400" />
            <span>School Photo Gallery</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white">
            Moments at IQRA Public School
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            Capturing sports competitions, field trips, PTMs, and student achievements.
          </p>

          <div className="pt-2 flex justify-center">
            <a
              href={VERIFIED_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Follow {VERIFIED_INFO.instagramHandle} ({VERIFIED_INFO.instagramFollowers})</span>
            </a>
          </div>
        </div>
      </section>

      {/* MAIN GALLERY SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 pb-6">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-brand-red text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Photos
            </button>

            {INSTAGRAM_HIGHLIGHT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-brand-red text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div 
                key={item.id}
                onClick={() => setActiveModalImage(item)}
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-200 group cursor-pointer hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-95 group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/90 text-slate-900 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
                      <ZoomIn className="w-4 h-4 text-brand-red" />
                      <span>Click to view</span>
                    </span>
                  </div>
                  
                  <div className="absolute top-3 right-3">
                    <PlaceholderBadge text="Photo placeholder" />
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <span className="text-[10px] font-black text-brand-red uppercase tracking-wider bg-brand-red-light px-2.5 py-1 rounded-md">
                    {item.category.toUpperCase()}
                  </span>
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

          {/* Instagram Follow Callout */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
            <h3 className="font-heading text-xl font-bold text-slate-900">
              Want to see more recent photos and updates?
            </h3>
            <p className="text-xs text-slate-600 max-w-lg mx-auto">
              Our Instagram page is actively updated with recent Sports 2025-26 matches, school field trips, parent-teacher meetings, and prize distributions.
            </p>
            <div>
              <a
                href={VERIFIED_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md transition-all"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Visit Instagram @iqrapublicschoolmeerut</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {activeModalImage && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md p-4 flex items-center justify-center animate-in fade-in duration-200"
          onClick={() => setActiveModalImage(null)}
        >
          <div 
            className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full border border-slate-700 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setActiveModalImage(null)}
              className="absolute top-4 right-4 z-10 bg-slate-900/80 hover:bg-slate-900 text-white p-2 rounded-full shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative max-h-[70vh] bg-slate-900 flex items-center justify-center">
              <img 
                src={activeModalImage.image} 
                alt={activeModalImage.title}
                className="max-h-[70vh] w-auto object-contain" 
              />
            </div>

            <div className="p-6 space-y-3 bg-white">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
                  {activeModalImage.category}
                </span>
                <PlaceholderBadge text="Photo placeholder — to be updated by school" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-slate-900">
                {activeModalImage.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeModalImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
