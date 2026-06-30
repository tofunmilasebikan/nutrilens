export type CalorieConfidence = 'high' | 'medium' | 'low';

export interface DishNutritionEstimate {
  id: string;
  name: string;
  aliases: string[];
  category: string;
  commonIngredients: string[];
  defaultServingGrams: number;
  estimatedCalories: number;
  estimatedProteinGrams: number;
  estimatedCarbsGrams: number;
  estimatedFatGrams: number;
  calorieConfidence: CalorieConfidence;
  recognitionKeywords: string[];
  notes: string;
}

export interface CuisinePack {
  country: string;
  isoCode: string;
  cuisineRegion: string;
  dishes: DishNutritionEstimate[];
}

export interface DishWithCountry extends DishNutritionEstimate {
  country: string;
  isoCode: string;
  cuisineRegion: string;
}

export interface VisionDishInput {
  detectedName: string;
  possibleCuisine?: string;
  confidence?: number;
}

export interface DishMatchResult {
  matched: boolean;
  dish: DishWithCountry | null;
  matchConfidence: number;
  sourceCountry: string | null;
  calorieEstimate: number | null;
  calorieConfidence: CalorieConfidence | null;
  notes: string | null;
  matchMethod: 'exact-name' | 'alias' | 'keyword' | 'fuzzy' | 'none';
}
