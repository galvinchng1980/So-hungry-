
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { FoodPlace } from '../types';

interface MapViewProps {
  places: FoodPlace[];
  center: { lat: number, lng: number };
}

const MapView: React.FC<MapViewProps> = ({ places, center }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current, {
        center: [center.lat, center.lng],
        zoom: 14,
        zoomControl: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(mapInstance.current);

      L.control.zoom({ position: 'bottomright' }).addTo(mapInstance.current);
    } else {
      mapInstance.current.setView([center.lat, center.lng], 14);
    }

    // Clear existing markers
    mapInstance.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        mapInstance.current?.removeLayer(layer);
      }
    });

    const customIcon = L.divIcon({
      html: `<div class="w-8 h-8 bg-orange-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white">
               <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 21l-8.228-9.288a5 5 0 117.456-6.67L12 6.242l.772-.8a5 5 0 117.456 6.67L12 21z" />
               </svg>
             </div>`,
      className: '',
      iconSize: [32, 32],
      iconAnchor: [16, 32]
    });

    places.forEach((place) => {
      if (place.coords) {
        const hoursHtml = place.openingHours 
          ? `<p class="text-[9px] text-emerald-600 font-bold uppercase mt-0.5">🕒 ${place.openingHours}</p>` 
          : '';
          
        const marker = L.marker([place.coords.lat, place.coords.lng], { icon: customIcon })
          .addTo(mapInstance.current!)
          .bindPopup(`
            <div class="p-1 min-w-[140px]">
              <h4 class="font-bold text-gray-900 leading-tight">${place.name}</h4>
              <p class="text-[10px] text-orange-600 font-bold uppercase mt-1">Order: ${place.dishName}</p>
              ${hoursHtml}
              <a href="${place.mapsUrl || '#'}" target="_blank" class="block mt-2 text-center py-2 bg-blue-600 text-white text-[10px] font-black rounded-lg no-underline tracking-widest">VIEW ON MAPS</a>
            </div>
          `);
      }
    });

    return () => {
      // Clean up if needed, though with mapInstance.current it persists correctly between view toggles
    };
  }, [places, center]);

  return (
    <div className="w-full h-[60vh] rounded-[32px] overflow-hidden border border-orange-100 shadow-inner bg-gray-100 relative z-0">
      <div ref={mapRef} className="w-full h-full" />
    </div>
  );
};

export default MapView;
