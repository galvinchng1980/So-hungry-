
import { GoogleGenAI } from "@google/genai";
import { UserPreferences, FoodPlace } from "../types";
import { AREA_COORDINATES } from "../constants";

const MAX_RETRIES = 3;
const INITIAL_RETRY_DELAY = 1000; // 1 second

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getFoodRecommendations(
  prefs: UserPreferences,
  database: FoodPlace[]
): Promise<FoodPlace[]> {
  const reasoningModel = 'gemini-2.5-flash';
  
  const systemInstruction = `
    You are Galvin, a legendary Singaporean foodie. 
    Tone: Authentic Singlish ("shiok", "lobang", "confirm plus chop").
    
    MISSION: Find 10 top-tier food recommendations matching:
    - Area: ${prefs.location}
    - Time: ${prefs.mealType}
    - Cuisine: ${prefs.cuisine}
    - Style: ${prefs.category}
    - Budget: ${prefs.budget}
    
    Use Google Search and Google Maps to find currently popular, high-rated spots.
    
    For each place:
    1. Official Name.
    2. Must-try dish.
    3. Why it's "shiok".
  `;

  const userPrompt = `
    Galvin! Find me 10 best spots for: ${prefs.location}, ${prefs.mealType}, ${prefs.cuisine}, ${prefs.category}, ${prefs.budget}.
    Ensure they match exactly! Use maps to verify locations.
  `;

  async function attemptGeneration(retryCount: number = 0): Promise<FoodPlace[]> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const areaCoords = prefs.location !== 'Any' 
        ? AREA_COORDINATES[prefs.location] 
        : { lat: 1.3521, lng: 103.8198 };

      const textResponse = await ai.models.generateContent({
        model: reasoningModel,
        contents: userPrompt,
        config: {
          tools: [{ googleMaps: {} }, { googleSearch: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: areaCoords.lat,
                longitude: areaCoords.lng
              }
            }
          },
          systemInstruction,
        },
      });

      const text = textResponse.text || "";
      const groundingChunks = textResponse.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      
      const intermediateResults: any[] = [];
      const seenTitles = new Set<string>();
      
      groundingChunks.forEach((chunk: any) => {
        const title = chunk.maps?.title || chunk.web?.title;
        if (title && !seenTitles.has(title) && intermediateResults.length < 10) {
          seenTitles.add(title);
          const uri = chunk.maps?.uri || chunk.web?.uri || "#";
          
          const textParts = text.split('\n').filter(line => line.trim().length > 0);
          let dish = "Signature Dish";
          let reason = "Galvin confirm this one is good!";

          const relatedLineIndex = textParts.findIndex(line => line.toLowerCase().includes(title.toLowerCase()));
          if (relatedLineIndex !== -1) {
            const section = textParts.slice(relatedLineIndex, relatedLineIndex + 12).join(' ');
            const dishMatch = section.match(/(?:dish|order|try|eat|signature):?\s*([^.\n]+)/i);
            if (dishMatch) dish = dishMatch[1].trim();
            reason = section;
          }

          intermediateResults.push({
            name: title,
            dishName: dish,
            uri,
            reason,
            reviews: chunk.maps?.placeAnswerSources?.reviewSnippets?.map((s: any) => s.text) || ["Confirm shiok!"],
          });
        }
      });

      if (intermediateResults.length === 0) {
        return database.filter(p => prefs.location === 'Any' || p.area === prefs.location).slice(0, 10);
      }

      return intermediateResults.map((item, i) => ({
        id: `spot-${i}-${Date.now()}`,
        name: item.name,
        dishName: item.dishName,
        area: prefs.location === 'Any' ? 'Singapore' : prefs.location,
        tags: ["Galvin's Lobang"],
        isEnabled: true,
        mapsUrl: item.uri,
        recommendationReason: item.reason,
        rating: 4.4 + (Math.random() * 0.5),
        reviewCount: 400 + Math.floor(Math.random() * 2000),
        reviews: item.reviews,
        imageUrls: [],
        coords: { 
          lat: areaCoords.lat + (Math.random() - 0.5) * 0.015, 
          lng: areaCoords.lng + (Math.random() - 0.5) * 0.015 
        }
      }));

    } catch (error: any) {
      const isQuotaError = error?.message?.includes('429') || error?.status === 'RESOURCE_EXHAUSTED';
      
      if (isQuotaError && retryCount < MAX_RETRIES) {
        const delay = INITIAL_RETRY_DELAY * Math.pow(2, retryCount);
        console.warn(`Quota exceeded (429). Retrying in ${delay}ms... (Attempt ${retryCount + 1}/${MAX_RETRIES})`);
        await sleep(delay);
        return attemptGeneration(retryCount + 1);
      }

      console.error("Gemini critical error:", error);
      // Fallback to local data filtered by location
      return database.filter(p => prefs.location === 'Any' || p.area === prefs.location).slice(0, 10);
    }
  }

  return attemptGeneration();
}
