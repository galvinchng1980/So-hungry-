
import React, { useState } from 'react';
import { FoodPlace, FoodCategory, Cuisine, BudgetRange } from '../types';
import { SINGAPORE_AREAS } from '../constants';

interface AdminPanelProps {
  foodPlaces: FoodPlace[];
  onUpdate: (places: FoodPlace[]) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ foodPlaces, onUpdate }) => {
  const [newPlace, setNewPlace] = useState<Partial<FoodPlace>>({
    name: '',
    dishName: '',
    area: SINGAPORE_AREAS[0],
    category: FoodCategory.HAWKER,
    cuisine: Cuisine.CHINESE,
    priceRange: BudgetRange.UNDER_10,
    tags: [],
    isEnabled: true
  });

  const handleAdd = () => {
    if (!newPlace.name || !newPlace.dishName) return;
    const place: FoodPlace = {
      ...newPlace as FoodPlace,
      id: Date.now().toString(),
      tags: typeof newPlace.tags === 'string' ? (newPlace.tags as string).split(',').map(t => t.trim()) : []
    };
    onUpdate([place, ...foodPlaces]);
    setNewPlace({ ...newPlace, name: '', dishName: '' });
  };

  const toggleStatus = (id: string) => {
    onUpdate(foodPlaces.map(p => p.id === id ? { ...p, isEnabled: !p.isEnabled } : p));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="bg-gray-50 p-6 rounded-3xl border border-gray-200">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-black">
          <span>Add New Makan Spot</span>
        </h2>
        <div className="space-y-4">
          <input 
            placeholder="Place Name"
            value={newPlace.name}
            onChange={e => setNewPlace({...newPlace, name: e.target.value})}
            className="w-full p-3 rounded-xl border bg-white text-black"
          />
          <input 
            placeholder="Must-try Dish"
            value={newPlace.dishName}
            onChange={e => setNewPlace({...newPlace, dishName: e.target.value})}
            className="w-full p-3 rounded-xl border bg-white text-black"
          />
          <div className="grid grid-cols-2 gap-2">
             <select 
              value={newPlace.area}
              onChange={e => setNewPlace({...newPlace, area: e.target.value})}
              className="p-3 rounded-xl border bg-white text-black"
            >
              {SINGAPORE_AREAS.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <select 
              value={newPlace.category}
              onChange={e => setNewPlace({...newPlace, category: e.target.value as FoodCategory})}
              className="p-3 rounded-xl border bg-white text-black"
            >
              {Object.values(FoodCategory).map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <input 
            placeholder="Tags (comma separated)"
            onChange={e => setNewPlace({...newPlace, tags: e.target.value as any})}
            className="w-full p-3 rounded-xl border bg-white text-black"
          />
          <button 
            onClick={handleAdd}
            className="w-full py-3 bg-black text-white rounded-xl font-bold active:scale-95 transition-transform"
          >
            Save Spot
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold mb-3 text-black">Manage Listing</h3>
        <div className="space-y-2">
          {foodPlaces.map(p => (
            <div key={p.id} className="flex items-center justify-between p-4 bg-white border rounded-2xl shadow-sm">
              <div>
                <p className="font-bold text-black">{p.name}</p>
                <p className="text-xs text-gray-500">{p.area} • {p.cuisine}</p>
              </div>
              <button 
                onClick={() => toggleStatus(p.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold ${p.isEnabled ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
              >
                {p.isEnabled ? 'Active' : 'Disabled'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
