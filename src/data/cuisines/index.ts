import {
  CalorieConfidence,
  CuisinePack,
  DishMatchResult,
  DishNutritionEstimate,
  DishWithCountry,
  VisionDishInput,
} from '../../types/cuisine';

import nigeriaData from './nigeria.json';
import somaliaData from './somalia.json';
import moroccoData from './morocco.json';
import nepalData from './nepal.json';
import indiaData from './india.json';
import mexicoData from './mexico.json';
import ethiopiaData from './ethiopia.json';
import ghanaData from './ghana.json';
import japanData from './japan.json';
import italyData from './italy.json';

const rawPacks = [
  nigeriaData,
  somaliaData,
  moroccoData,
  nepalData,
  indiaData,
  mexicoData,
  ethiopiaData,
  ghanaData,
  japanData,
  italyData,
] as CuisinePack[];

function normalize(text: string): string {
  return text.toLowerCase().trim().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ');
}

function attachCountry(pack: CuisinePack): DishWithCountry[] {
  return pack.dishes.map((dish) => ({
    ...dish,
    country: pack.country,
    isoCode: pack.isoCode,
    cuisineRegion: pack.cuisineRegion,
  }));
}

const allDishesCache: DishWithCountry[] = rawPacks.flatMap(attachCountry);

export function getAllCuisinePacks(): CuisinePack[] {
  return rawPacks;
}

export function getDishesByCountry(countryName: string): DishWithCountry[] {
  const normalized = normalize(countryName);
  const pack = rawPacks.find(
    (p) =>
      normalize(p.country) === normalized ||
      p.isoCode.toLowerCase() === normalized,
  );
  return pack ? attachCountry(pack) : [];
}

export function getAllDishes(): DishWithCountry[] {
  return allDishesCache;
}

function scoreDishMatch(
  dish: DishWithCountry,
  query: string,
  preferredCountry?: string,
): { score: number; method: DishMatchResult['matchMethod'] } {
  const q = normalize(query);
  if (!q) return { score: 0, method: 'none' };

  const name = normalize(dish.name);
  const aliases = dish.aliases.map(normalize);
  const keywords = dish.recognitionKeywords.map(normalize);

  let score = 0;
  let method: DishMatchResult['matchMethod'] = 'none';

  if (name === q) {
    score = 100;
    method = 'exact-name';
  } else if (aliases.some((a) => a === q)) {
    score = 95;
    method = 'alias';
  } else if (name.includes(q) || q.includes(name)) {
    score = 85;
    method = 'fuzzy';
  } else if (aliases.some((a) => a.includes(q) || q.includes(a))) {
    score = 80;
    method = 'alias';
  } else if (keywords.some((k) => k.includes(q) || q.includes(k))) {
    score = 70;
    method = 'keyword';
  } else {
    const qTokens = q.split(' ').filter(Boolean);
    const corpus = [name, ...aliases, ...keywords].join(' ');
    const hits = qTokens.filter((t) => corpus.includes(t)).length;
    if (hits > 0) {
      score = 40 + hits * 10;
      method = 'fuzzy';
    }
  }

  if (preferredCountry) {
    const countryNorm = normalize(preferredCountry);
    if (
      normalize(dish.country) === countryNorm ||
      dish.isoCode.toLowerCase() === countryNorm
    ) {
      score += 8;
    }
  }

  return { score, method };
}

export function searchDishes(query: string): DishWithCountry[] {
  const q = normalize(query);
  if (!q) return [];

  return allDishesCache
    .map((dish) => ({ dish, ...scoreDishMatch(dish, q) }))
    .filter(({ score }) => score >= 40)
    .sort((a, b) => b.score - a.score)
    .map(({ dish }) => dish);
}

export function findDishByName(name: string): DishWithCountry | null {
  const q = normalize(name);
  return (
    allDishesCache.find((dish) => normalize(dish.name) === q) ?? null
  );
}

export function findDishByAlias(alias: string): DishWithCountry | null {
  const q = normalize(alias);
  return (
    allDishesCache.find((dish) =>
      dish.aliases.some((a) => normalize(a) === q),
    ) ?? null
  );
}

export function matchDishFromVisionResult(
  visionResult: VisionDishInput,
): DishMatchResult {
  const { detectedName, possibleCuisine, confidence = 0.5 } = visionResult;

  const ranked = allDishesCache
    .map((dish) => ({
      dish,
      ...scoreDishMatch(dish, detectedName, possibleCuisine),
    }))
    .filter(({ score }) => score >= 40)
    .sort((a, b) => b.score - a.score);

  if (ranked.length === 0) {
    return {
      matched: false,
      dish: null,
      matchConfidence: 0,
      sourceCountry: null,
      calorieEstimate: null,
      calorieConfidence: null,
      notes: 'No matching dish found in the launch cuisine database.',
      matchMethod: 'none',
    };
  }

  const best = ranked[0];
  const visionWeight = Math.min(Math.max(confidence, 0), 1);
  const matchConfidence = Math.round(
    Math.min(100, best.score * 0.7 + visionWeight * 30),
  );

  return {
    matched: true,
    dish: best.dish,
    matchConfidence,
    sourceCountry: best.dish.country,
    calorieEstimate: best.dish.estimatedCalories,
    calorieConfidence: best.dish.calorieConfidence as CalorieConfidence,
    notes: best.dish.notes,
    matchMethod: best.method,
  };
}

export function getDishById(id: string): DishWithCountry | null {
  return allDishesCache.find((d) => d.id === id) ?? null;
}

export type { CuisinePack, DishNutritionEstimate, DishMatchResult, DishWithCountry };
