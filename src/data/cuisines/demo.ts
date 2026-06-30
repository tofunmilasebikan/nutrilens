/**
 * Phase 3 cuisine database demo — run with:
 *   npx tsx src/data/cuisines/demo.ts
 */
import {
  searchDishes,
  matchDishFromVisionResult,
  getAllDishes,
  getAllCuisinePacks,
} from './index';

function heading(text: string) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(text);
  console.log('='.repeat(60));
}

function showSearch(label: string, query: string) {
  const results = searchDishes(query);
  const top = results[0];
  console.log(`\nSearch "${query}" (${label}):`);
  if (!top) {
    console.log('  No match found.');
    return;
  }
  console.log(`  → ${top.name} (${top.country})`);
  console.log(`    ${top.estimatedCalories} cal | confidence: ${top.calorieConfidence}`);
  console.log(`    ${top.notes.slice(0, 80)}...`);
}

heading('NutriLens Phase 3 — Global Cuisine Database Demo');

const packs = getAllCuisinePacks();
const dishes = getAllDishes();
console.log(`Countries: ${packs.length}`);
console.log(`Total dishes: ${dishes.length}`);

showSearch('Example 1', 'jollof');
showSearch('Example 2', 'bariis');
showSearch('Example 3', 'tagine');
showSearch('Example 4', 'momo');
showSearch('Example 5', 'injera');

heading('Vision AI match example — Somali Bariis Iskukaris');
const visionMatch = matchDishFromVisionResult({
  detectedName: 'bariis iskukaris',
  possibleCuisine: 'Somali',
  confidence: 0.82,
});
console.log(JSON.stringify(visionMatch, null, 2));

heading('Vision AI match example — Moroccan Zaalouk');
const zaaloukMatch = matchDishFromVisionResult({
  detectedName: 'zaalouk eggplant dip',
  possibleCuisine: 'Morocco',
  confidence: 0.75,
});
console.log(JSON.stringify(zaaloukMatch, null, 2));

console.log('\nDemo complete.\n');
