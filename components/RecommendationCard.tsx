
import React from 'react';
import { FoodPlace } from '../types';

interface RecommendationCardProps {
  place: FoodPlace;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ place }) => {
  const fallbackUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name} ${place.area} Singapore`)}`;
  const finalUrl = place.mapsUrl || fallbackUrl;

  return (
    <div className="bg-white rounded-[32px] shadow-lg border border-amber-50 overflow-hidden group mb-6 transition-all animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="p-5 relative">
        {/* Cuisine Tag - repositioned since image is gone */}
        <div className="flex justify-between items-start mb-4">
          <span className="px-3 py-1 bg-orange-600/10 text-orange-600 text-[8px] font-black rounded-full uppercase tracking-widest">
            {place.cuisine || 'SG Local'}
          </span>
          
          <div className="bg-yellow-400 text-yellow-950 px-3 py-1 rounded-2xl shadow-md border-2 border-white flex items-center gap-1.5">
            <span className="text-sm font-black leading-none">⭐ {place.rating?.toFixed(1) || '4.0'}</span>
            <span className="text-[7px] font-bold uppercase tracking-tighter opacity-70">
              ({place.reviewCount?.toLocaleString() || '100+'})
            </span>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-2xl font-black text-gray-900 leading-none tracking-tighter mb-1.5">{place.name}</h3>
          <div className="flex items-center gap-3 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              {place.area}
            </span>
          </div>
        </div>

        <div className="bg-red-50/50 rounded-2xl p-4 mb-5 border border-red-100/50">
          <p className="text-red-700 font-black text-[8px] uppercase tracking-widest mb-1 opacity-70">Signature Order:</p>
          <p className="text-gray-900 font-black text-xl italic leading-tight tracking-tight">"{place.dishName}"</p>
        </div>

        {place.recommendationReason && (
          <p className="text-gray-600 text-[11px] leading-relaxed font-bold italic border-l-2 border-amber-300 pl-4 mb-6">
            {place.recommendationReason.split('\n')[0].replace(/^[*-]\s*/, '')}
          </p>
        )}

        <div className="space-y-2.5 mb-6">
           <p className="text-[8px] font-black text-amber-900/30 uppercase tracking-widest">What people say:</p>
           {place.reviews?.slice(0, 2).map((r, i) => (
             <div key={i} className="bg-amber-50/10 p-2.5 rounded-xl text-[10px] font-medium italic text-gray-700 leading-snug border border-amber-100/20">
               "{r.length > 120 ? r.substring(0, 120) + '...' : r}"
             </div>
           ))}
        </div>

        <div className="flex flex-col gap-2">
          <a 
            href={finalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black shadow-lg shadow-blue-100 flex items-center justify-center gap-2 uppercase tracking-widest hover:bg-blue-700 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            View Direction
          </a>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;
