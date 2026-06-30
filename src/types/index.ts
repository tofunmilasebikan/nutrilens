export type EstimateQuality = 'High' | 'Medium' | 'Low';

export interface MacroBreakdown {
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  estimateQuality: EstimateQuality;
}

export interface HeatmapZone {
  id: string;
  foodItemId: string;
  x: number;
  y: number;
  radius: number;
  intensity: number;
}

export type MealType = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';

export interface MealScan {
  id: string;
  imageUri: string;
  date: string;
  mealType: MealType;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  estimateQuality: EstimateQuality;
  items: FoodItem[];
  heatmapZones: HeatmapZone[];
}
