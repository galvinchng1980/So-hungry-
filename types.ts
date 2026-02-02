
export enum MealType {
  BREAKFAST = 'Breakfast',
  LUNCH = 'Lunch',
  DINNER = 'Dinner',
  SUPPER = 'Supper'
}

export enum FoodCategory {
  HAWKER = 'Hawker',
  CAFE = 'Cafe',
  RESTAURANT = 'Restaurant'
}

export enum Cuisine {
  CHINESE = 'Chinese',
  MALAY = 'Malay',
  INDIAN = 'Indian',
  WESTERN = 'Western',
  JAPANESE = 'Japanese',
  KOREAN = 'Korean',
  MIXED = 'Mixed'
}

export enum BudgetRange {
  UNDER_5 = '<$5',
  UNDER_10 = '$5–10',
  UNDER_20 = '$10–20',
  OVER_20 = '$20+'
}

export interface FoodPlace {
  id: string;
  name: string;
  dishName: string;
  area: string;
  category?: FoodCategory;
  cuisine?: Cuisine;
  priceRange?: BudgetRange | string;
  tags: string[];
  recommendationReason?: string;
  isEnabled: boolean;
  mapsUrl?: string;
  rating?: number;
  reviewCount?: number;
  openingHours?: string;
  reviews?: string[];
  imageUrls?: string[];
  coords?: { lat: number, lng: number };
}

export interface UserPreferences {
  location: string;
  mealType: MealType;
  category: FoodCategory | 'Any';
  cuisine: Cuisine | 'Any';
  budget: BudgetRange | 'Any';
  coords?: { lat: number, lng: number };
}
