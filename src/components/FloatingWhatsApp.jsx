import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { VERIFIED_INFO } from '../data/content';

export const FloatingWhatsApp = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 group">
      {/* Interactive Tooltip Card */}
      {showTooltip && (
        <div className="bg-white text-slate-900 px-4 py-3 rounded-2xl shadow-2xl border border-slate-100 max-w-xs flex items-start gap-3 animate-bounce duration-1000">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1.5 shrink-0 animate-ping"></div>
          <div>
            <div className="text-xs font-bold text-slate-900">Admission Desk Online</div>
            <p className="text-xs text-slate-600">
              Have questions about admissions? Chat with us on WhatsApp.
            </p>
          </div>
          <button 
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-slate-600 ml-1 p-0.5"
            aria-label="Close message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main WhatsApp Button */}
      <a
        href={VERIFIED_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center relative group"
        aria-label="Chat with IQRA Public School on WhatsApp"
      >
        <MessageSquare className="w-7 h-7 fill-white/20" />
        
        {/* Pulse Ring */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-600"></span>
        </span>
      </a>
    </div>
  );
};

export default FloatingWhatsApp;
