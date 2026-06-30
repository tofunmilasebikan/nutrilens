import { EstimateQuality, FoodItem, HeatmapZone, MealScan, MealType } from '../types';

function inferMealType(): MealType {
  const hour = new Date().getHours();
  if (hour < 11) return 'Breakfast';
  if (hour < 15) return 'Lunch';
  if (hour < 18) return 'Dinner';
  return 'Snack';
}

function overallQuality(items: FoodItem[]): EstimateQuality {
  const scores = { High: 3, Medium: 2, Low: 1 };
  const avg =
    items.reduce((sum, item) => sum + scores[item.estimateQuality], 0) / items.length;
  if (avg >= 2.5) return 'High';
  if (avg >= 1.5) return 'Medium';
  return 'Low';
}

const JOLLOF_SCAN: Omit<MealScan, 'id' | 'imageUri' | 'date' | 'mealType'> = {
  totalCalories: 810,
  totalProtein: 36,
  totalCarbs: 100,
  totalFat: 29,
  estimateQuality: 'Medium',
  items: [
    {
      id: 'item-1',
      name: 'Jollof rice',
      calories: 420,
      protein: 8,
      carbs: 65,
      fat: 12,
      estimateQuality: 'High',
    },
    {
      id: 'item-2',
      name: 'Chicken',
      calories: 210,
      protein: 26,
      carbs: 0,
      fat: 11,
      estimateQuality: 'Medium',
    },
    {
      id: 'item-3',
      name: 'Plantain',
      calories: 180,
      protein: 2,
      carbs: 35,
      fat: 6,
      estimateQuality: 'Medium',
    },
  ],
  heatmapZones: [
    { id: 'zone-1', foodItemId: 'item-1', x: 0.35, y: 0.42, radius: 0.28, intensity: 0.85 },
    { id: 'zone-2', foodItemId: 'item-2', x: 0.62, y: 0.38, radius: 0.22, intensity: 0.65 },
    { id: 'zone-3', foodItemId: 'item-3', x: 0.48, y: 0.68, radius: 0.2, intensity: 0.55 },
  ],
};

const PASTA_SCAN: Omit<MealScan, 'id' | 'imageUri' | 'date' | 'mealType'> = {
  totalCalories: 640,
  totalProtein: 30,
  totalCarbs: 72,
  totalFat: 22,
  estimateQuality: 'High',
  items: [
    {
      id: 'item-1',
      name: 'Pasta',
      calories: 320,
      protein: 12,
      carbs: 58,
      fat: 6,
      estimateQuality: 'High',
    },
    {
      id: 'item-2',
      name: 'Meatballs',
      calories: 240,
      protein: 16,
      carbs: 8,
      fat: 14,
      estimateQuality: 'High',
    },
    {
      id: 'item-3',
      name: 'Salad',
      calories: 80,
      protein: 2,
      carbs: 6,
      fat: 2,
      estimateQuality: 'Medium',
    },
  ],
  heatmapZones: [
    { id: 'zone-1', foodItemId: 'item-1', x: 0.4, y: 0.45, radius: 0.3, intensity: 0.75 },
    { id: 'zone-2', foodItemId: 'item-2', x: 0.58, y: 0.52, radius: 0.24, intensity: 0.7 },
    { id: 'zone-3', foodItemId: 'item-3', x: 0.72, y: 0.35, radius: 0.18, intensity: 0.35 },
  ],
};

const SCAN_VARIANTS = [JOLLOF_SCAN, PASTA_SCAN];

export async function analyzeFoodImage(imageUri: string): Promise<MealScan> {
  await new Promise((resolve) => setTimeout(resolve, 2200));

  const variant = SCAN_VARIANTS[Math.floor(Math.random() * SCAN_VARIANTS.length)];
  const quality = overallQuality(variant.items);

  return {
    id: `scan-${Date.now()}`,
    imageUri,
    date: new Date().toISOString(),
    mealType: inferMealType(),
    ...variant,
    estimateQuality: quality,
  };
}
