
import React, { useState } from 'react';
import { UserPreferences, MealType, FoodCategory, Cuisine, BudgetRange } from '../types';
import { SINGAPORE_AREAS, AREA_COORDINATES } from '../constants';

interface FilterFormProps {
  preferences: UserPreferences;
  onChange: (prefs: UserPreferences) => void;
  onRecommend: () => void;
  loading: boolean;
}

const FilterForm: React.FC<FilterFormProps> = ({ preferences, onChange, onRecommend, loading }) => {
  const [isDetecting, setIsDetecting] = useState(false);

  const handleChange = (field: keyof UserPreferences, value: any) => {
    onChange({ ...preferences, [field]: value });
  };

  const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const p = 0.017453292519943295;
    const c = Math.cos;
    const a = 0.5 - c((lat2 - lat1) * p) / 2 +
      c(lat1 * p) * c(lat2 * p) *
      (1 - c((lon2 - lon1) * p)) / 2;
    return 12742 * Math.asin(Math.sqrt(a));
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setIsDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        let closestArea = SINGAPORE_AREAS[0];
        let minDistance = Infinity;

        Object.entries(AREA_COORDINATES).forEach(([area, coords]) => {
          const dist = getDistance(latitude, longitude, coords.lat, coords.lng);
          if (dist < minDistance) {
            minDistance = dist;
            closestArea = area;
          }
        });

        onChange({
          ...preferences,
          location: closestArea,
          coords: { lat: latitude, lng: longitude }
        });
        setIsDetecting(false);
      },
      (error) => {
        console.error(error);
        alert("Unable to retrieve your location. Using default.");
        setIsDetecting(false);
      }
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-[35px] border border-amber-100 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <label className="text-xs font-black text-amber-900 uppercase tracking-widest">📍 Current Location</label>
          <button
            onClick={detectLocation}
            disabled={isDetecting}
            className="text-[10px] font-black text-orange-600 bg-amber-50 px-3 py-1.5 rounded-full border border-orange-100 hover:bg-amber-100 transition-all flex items-center gap-1.5 active:scale-95 shadow-sm"
          >
            {isDetecting ? (
              <span className="flex items-center gap-1">
                <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                CHECKING...
              </span>
            ) : "REFRESH GPS"}
          </button>
        </div>
        <select 
          value={preferences.location}
          onChange={(e) => handleChange('location', e.target.value)}
          className="w-full p-4 bg-amber-50/30 border border-amber-100 rounded-[22px] focus:ring-4 focus:ring-orange-100 outline-none transition-all text-gray-900 font-bold appearance-none shadow-inner"
        >
          <option value="Any">Everywhere also can</option>
          {SINGAPORE_AREAS.map(area => <option key={area} value={area}>{area}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/80 p-5 rounded-[30px] border border-amber-100 shadow-lg">
          <label className="block text-[10px] font-black text-amber-900 uppercase tracking-widest mb-3">⏰ When?</label>
          <select 
            value={preferences.mealType}
            onChange={(e) => handleChange('mealType', e.target.value)}
            className="w-full p-3 bg-transparent border-none rounded-xl focus:ring-0 outline-none text-gray-900 font-extrabold appearance-none text-sm"
          >
            {Object.values(MealType).map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div className="bg-white/80 p-5 rounded-[30px] border border-amber-100 shadow-lg">
          <label className="block text-[10px] font-black text-amber-900 uppercase tracking-widest mb-3">💰 How Much?</label>
          <select 
            value={preferences.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
            className="w-full p-3 bg-transparent border-none rounded-xl focus:ring-0 outline-none text-gray-900 font-extrabold appearance-none text-sm"
          >
            <option value="Any">No Limit</option>
            {Object.values(BudgetRange).map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-[10px] font-black text-amber-900 uppercase tracking-[0.2em] mb-4 text-center">🍜 Craving What?</label>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => handleChange('cuisine', 'Any')}
              className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${preferences.cuisine === 'Any' ? 'bg-orange-600 text-white shadow-xl scale-105' : 'bg-white text-amber-900/60 border border-amber-100 hover:bg-amber-50 shadow-sm'}`}
            >
              Anything
            </button>
            {Object.values(Cuisine).map(v => (
              <button
                key={v}
                onClick={() => handleChange('cuisine', v)}
                className={`px-5 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${preferences.cuisine === v ? 'bg-orange-600 text-white shadow-xl scale-105' : 'bg-white text-amber-900/60 border border-amber-100 hover:bg-amber-50 shadow-sm'}`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black text-amber-900 uppercase tracking-[0.2em] mb-4 text-center">🏬 Vibe?</label>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => handleChange('category', 'Any')}
              className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${preferences.category === 'Any' ? 'bg-orange-600 text-white shadow-xl scale-105' : 'bg-white text-amber-900/60 border border-amber-100 hover:bg-amber-50 shadow-sm'}`}
            >
              Any
            </button>
            {Object.values(FoodCategory).map(v => (
              <button
                key={v}
                onClick={() => handleChange('category', v)}
                className={`px-5 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${preferences.category === v ? 'bg-orange-600 text-white shadow-xl scale-105' : 'bg-white text-amber-900/60 border border-amber-100 hover:bg-amber-50 shadow-sm'}`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={onRecommend}
        disabled={loading}
        className="w-full py-6 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-[35px] font-black text-xl shadow-2xl shadow-orange-100 hover:brightness-110 active:scale-[0.97] transition-all disabled:opacity-50 mt-6 relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
        {loading ? (
          <span className="flex items-center justify-center gap-3 text-white relative z-10">
            <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            GALVIN IS THINKING...
          </span>
        ) : <span className="relative z-10 tracking-tight">GALVIN, FEED ME! 🤤</span>}
      </button>
    </div>
  );
};

export default FilterForm;
