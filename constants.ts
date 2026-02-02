
import { FoodCategory, Cuisine, BudgetRange, FoodPlace } from './types';

export const SINGAPORE_AREAS = [
  'CBD / Tanjong Pagar',
  'Orchard / Somerset',
  'Bugis / City Hall',
  'Tampines / East',
  'Bedok / East',
  'Jurong / West',
  'Woodlands / North',
  'Newton / Novena',
  'Ang Mo Kio / Bishan',
  'Geylang / Katong',
  'Tiong Bahru / Queenstown'
];

export const AREA_COORDINATES: Record<string, { lat: number, lng: number }> = {
  'CBD / Tanjong Pagar': { lat: 1.2789, lng: 103.8450 },
  'Orchard / Somerset': { lat: 1.3006, lng: 103.8385 },
  'Bugis / City Hall': { lat: 1.2991, lng: 103.8552 },
  'Tampines / East': { lat: 1.3521, lng: 103.9447 },
  'Bedok / East': { lat: 1.3236, lng: 103.9301 },
  'Jurong / West': { lat: 1.3329, lng: 103.7436 },
  'Woodlands / North': { lat: 1.4382, lng: 103.7890 },
  'Newton / Novena': { lat: 1.3146, lng: 103.8432 },
  'Ang Mo Kio / Bishan': { lat: 1.3691, lng: 103.8454 },
  'Geylang / Katong': { lat: 1.3167, lng: 103.8833 },
  'Tiong Bahru / Queenstown': { lat: 1.2865, lng: 103.8242 }
};

export const INITIAL_FOOD_PLACES: FoodPlace[] = [
  {
    id: '1',
    name: 'Tian Tian Hainanese Chicken Rice',
    dishName: 'Chicken Rice',
    area: 'CBD / Tanjong Pagar',
    category: FoodCategory.HAWKER,
    cuisine: Cuisine.CHINESE,
    priceRange: BudgetRange.UNDER_10,
    tags: ['popular', 'queue', 'tourist-fave'],
    isEnabled: true,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tian+Tian+Hainanese+Chicken+Rice+Maxwell',
    rating: 4.1,
    reviewCount: 5200,
    openingHours: '10:00 AM - 7:30 PM (Closed Mon)',
    recommendationReason: "The most famous chicken rice in SG. Even Gordon Ramsay tried before!"
  },
  {
    id: '2',
    name: 'Sungei Road Trishaw Laksa',
    dishName: 'Famous Laksa',
    area: 'Bugis / City Hall',
    category: FoodCategory.HAWKER,
    cuisine: Cuisine.CHINESE,
    priceRange: BudgetRange.UNDER_10,
    tags: ['michelin-bib-gourmand', 'spicy'],
    isEnabled: true,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sungei+Road+Trishaw+Laksa',
    rating: 4.3,
    reviewCount: 850,
    openingHours: '11:30 AM - 4:30 PM (Closed Wed)',
    recommendationReason: "Authentic charcoal-cooked laksa. Very rare to find this taste now!"
  },
  {
    id: '3',
    name: 'The Daily Cut',
    dishName: 'Custom Salad Bowl',
    area: 'CBD / Tanjong Pagar',
    category: FoodCategory.CAFE,
    cuisine: Cuisine.MIXED,
    priceRange: BudgetRange.UNDER_20,
    tags: ['healthy', 'office-crowd'],
    isEnabled: true,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Daily+Cut+Tanjong+Pagar',
    rating: 4.4,
    reviewCount: 420,
    openingHours: '11:00 AM - 8:30 PM'
  },
  {
    id: '4',
    name: 'Samy\'s Curry',
    dishName: 'Fish Head Curry',
    area: 'Newton / Novena',
    category: FoodCategory.RESTAURANT,
    cuisine: Cuisine.INDIAN,
    priceRange: BudgetRange.OVER_20,
    tags: ['traditional', 'spicy'],
    isEnabled: true,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Samy\'s+Curry+Dempsey',
    rating: 4.2,
    reviewCount: 3100,
    openingHours: '11:00 AM - 3:00 PM, 6:00 PM - 10:00 PM (Daily)'
  },
  {
    id: '5',
    name: 'Mr. Prata',
    dishName: 'Prata & Teh Tarik',
    area: 'Bedok / East',
    category: FoodCategory.HAWKER,
    cuisine: Cuisine.INDIAN,
    priceRange: BudgetRange.UNDER_5,
    tags: ['late-night', 'halal'],
    isEnabled: true,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mr.+Prata+Bedok',
    rating: 3.9,
    reviewCount: 1200,
    openingHours: '24 Hours'
  },
  {
    id: '6',
    name: 'Haji Kadir Food Chains',
    dishName: 'Tulang Merah',
    area: 'Geylang / Katong',
    category: FoodCategory.HAWKER,
    cuisine: Cuisine.MALAY,
    priceRange: BudgetRange.UNDER_10,
    tags: ['late-night', 'halal', 'spicy'],
    isEnabled: true,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Haji+Kadir+Golden+Mile',
    rating: 4.0,
    reviewCount: 650,
    openingHours: '12:00 PM - 12:00 AM'
  },
  {
    id: '7',
    name: 'Genki Sushi',
    dishName: 'Mentai Mayo Salmon',
    area: 'Orchard / Somerset',
    category: FoodCategory.RESTAURANT,
    cuisine: Cuisine.JAPANESE,
    priceRange: BudgetRange.UNDER_20,
    tags: ['quick-bite', 'tech-service'],
    isEnabled: true,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Genki+Sushi+Orchard+Central',
    rating: 4.5,
    reviewCount: 2800,
    openingHours: '11:00 AM - 10:00 PM'
  }
];
