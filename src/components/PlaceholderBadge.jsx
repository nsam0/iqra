import React from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Reusable badge for unverified school information as specified in the brief.
 * Keeps the site looking clean and professional while being transparent about pending details.
 */
export const PlaceholderBadge = ({ text = "To be updated by the school", className = "" }) => {
  return (
    <span 
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200/80 shadow-xs ${className}`}
      title="This information will be updated once official details are finalized."
    >
      <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
      <span>{text}</span>
    </span>
  );
};

export default PlaceholderBadge;
