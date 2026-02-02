
import React, { useState } from 'react';
import Layout from './components/Layout';
import FilterForm from './components/FilterForm';
import RecommendationCard from './components/RecommendationCard';
import MapView from './components/MapView';
import { UserPreferences, MealType, FoodPlace } from './types';
import { INITIAL_FOOD_PLACES, AREA_COORDINATES } from './constants';
import { getFoodRecommendations } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'results'>('home');
  const [displayMode, setDisplayMode] = useState<'list' | 'map'>('list');
  const [loading, setLoading] = useState(false);
  
  const [foodPlaces] = useState<FoodPlace[]>(() => {
    const saved = localStorage.getItem('makanlah_places');
    return saved ? JSON.parse(saved) : INITIAL_FOOD_PLACES;
  });

  const [preferences, setPreferences] = useState<UserPreferences>({
    location: 'Any',
    mealType: MealType.LUNCH,
    category: 'Any',
    cuisine: 'Any',
    budget: 'Any'
  });

  const [recommendations, setRecommendations] = useState<FoodPlace[]>([]);

  const handleRecommend = async () => {
    setLoading(true);
    try {
      const results = await getFoodRecommendations(preferences, foodPlaces);
      setRecommendations(results);
      setLoading(false);
      setView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error: any) {
      setLoading(false);
      console.error("Makan recommendation failed:", error);
      setView('results'); 
    }
  };

  const mapCenter = preferences.coords || (preferences.location !== 'Any' ? AREA_COORDINATES[preferences.location] : { lat: 1.3521, lng: 103.8198 });

  return (
    <Layout>
      {view === 'home' ? (
        <div className="animate-in slide-in-from-bottom-4 duration-500 mt-2">
          <div className="mb-6 text-center px-4">
            <div className="inline-block px-2 py-1 bg-amber-100 text-amber-800 rounded-full text-[8px] font-black uppercase tracking-[0.2em] mb-2">Makan Guide 🇸🇬</div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tighter leading-none mb-1">So hungry ah?</h2>
            <p className="text-gray-400 font-bold text-xs italic opacity-80">"Tell me what you want, I find the best one."</p>
          </div>
          <FilterForm 
            preferences={preferences} 
            onChange={setPreferences} 
            onRecommend={handleRecommend}
            loading={loading}
          />
        </div>
      ) : (
        <div className="animate-in fade-in duration-500">
          <div className="flex flex-col items-center mb-4 sticky top-[45px] z-40">
            <div className="bg-white/95 backdrop-blur-md border border-amber-100 shadow-xl rounded-[24px] p-1.5 w-full max-w-[320px] flex flex-col gap-1.5">
              <div className="flex items-center justify-between px-3 pt-1">
                <h2 className="text-[8px] font-black text-gray-400 uppercase tracking-[0.2em]">Lobangs</h2>
                <button 
                  onClick={() => setView('home')}
                  className="text-orange-600 font-black text-[8px] bg-amber-50 px-2 py-1 rounded-full border border-orange-100 uppercase transition-all"
                >
                  Search
                </button>
              </div>
              
              <div className="flex bg-amber-50/50 p-1 rounded-[16px]">
                <button 
                  onClick={() => setDisplayMode('list')}
                  className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-[12px] text-[8px] font-black transition-all ${displayMode === 'list' ? 'bg-white text-orange-600 shadow-sm' : 'text-amber-900/40'}`}
                >
                  LIST
                </button>
                <button 
                  onClick={() => setDisplayMode('map')}
                  className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-[12px] text-[8px] font-black transition-all ${displayMode === 'map' ? 'bg-white text-orange-600 shadow-sm' : 'text-amber-900/40'}`}
                >
                  MAP
                </button>
              </div>
            </div>
          </div>

          {recommendations.length > 0 ? (
            <div className="space-y-4 px-1">
              {displayMode === 'list' ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-400">
                  {recommendations.map(place => (
                    <RecommendationCard key={place.id} place={place} />
                  ))}
                </div>
              ) : (
                <div className="animate-in zoom-in duration-400">
                  <MapView places={recommendations} center={mapCenter} />
                </div>
              )}
              
              <div className="pt-4 pb-10 flex flex-col items-center">
                <button 
                  onClick={handleRecommend}
                  disabled={loading}
                  className="w-full py-4 bg-orange-600 text-white rounded-[24px] font-black text-sm shadow-xl shadow-orange-100 hover:bg-orange-700 active:scale-95 transition-all disabled:opacity-50 uppercase tracking-[0.15em]"
                >
                  {loading ? 'Finding More...' : 'Refresh My Cravings 🤤'}
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-[32px] border border-amber-50 shadow-xl mx-4">
              <p className="text-5xl mb-4">🏜️</p>
              <h3 className="text-xl font-black text-gray-900 mb-1 tracking-tight">Bo Lang Ah?</h3>
              <p className="text-gray-400 px-8 text-[10px] font-bold leading-relaxed">Galvin couldn't find anything here. Try another area or craving.</p>
              <button 
                onClick={() => setView('home')}
                className="mt-6 px-6 py-3 bg-orange-600 text-white rounded-full font-black text-[9px] shadow-lg shadow-orange-100 hover:bg-orange-700 transition-all uppercase tracking-[0.2em]"
              >
                Go Back
              </button>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
};

export default App;
