# Phase 3 — Global Cuisine Database

NutriLens launch pack: **10 countries × 30 dishes = 300 estimated nutrition entries.**

> These are **estimates**, not medical nutrition data. Each dish includes `calorieConfidence` (`high`, `medium`, `low`) so the app can be honest with users.

## Folder structure

```
src/data/cuisines/
  nigeria.json      somalia.json     morocco.json
  nepal.json        india.json       mexico.json
  ethiopia.json     ghana.json       japan.json
  italy.json
  index.ts          # helper functions
  demo.ts           # search/match examples
src/types/cuisine.ts
scripts/generate-cuisine-packs.mjs   # regenerate JSON from script
```

## Launch countries

| Country  | ISO | Region           | Dishes |
|----------|-----|------------------|--------|
| Nigeria  | NG  | West Africa      | 30     |
| Somalia  | SO  | Horn of Africa   | 30     |
| Morocco  | MA  | North Africa     | 30     |
| Nepal    | NP  | South Asia       | 30     |
| India    | IN  | South Asia       | 30     |
| Mexico   | MX  | Latin America    | 30     |
| Ethiopia | ET  | Horn of Africa   | 30     |
| Ghana    | GH  | West Africa      | 30     |
| Japan    | JP  | East Asia        | 30     |
| Italy    | IT  | Southern Europe  | 30     |

## Helper functions (`index.ts`)

| Function | Purpose |
|----------|---------|
| `getAllCuisinePacks()` | All 10 country packs |
| `getDishesByCountry(name)` | Dishes for one country |
| `getAllDishes()` | Flat list of 300 dishes with country metadata |
| `searchDishes(query)` | Text search by name, alias, keyword |
| `findDishByName(name)` | Exact name lookup |
| `findDishByAlias(alias)` | Exact alias lookup |
| `matchDishFromVisionResult(input)` | Match Vision AI output to best dish |

## Vision AI integration (future)

```typescript
// 1. Vision API returns detected dish names from photo
const visionOutput = {
  detectedName: 'bariis iskukaris',
  possibleCuisine: 'Somali',
  confidence: 0.82,
};

// 2. Match against cuisine database
import { matchDishFromVisionResult } from '@/data/cuisines';

const result = matchDishFromVisionResult(visionOutput);
// result.dish → full nutrition estimate
// result.calorieEstimate → 620
// result.calorieConfidence → 'medium'
// result.matchConfidence → 0–100 score
```

## Validation

```bash
# Count dishes per country (expect 30 each, 300 total)
node scripts/generate-cuisine-packs.mjs

# Run demo searches
npx tsx src/data/cuisines/demo.ts

# Typecheck
npx tsc --noEmit
```

## Confidence rules

- **high** — simpler items with predictable portions (bread, plain rice, tea)
- **medium** — common home/restaurant dishes with moderate variation
- **low** — complex stews, oil-rich dishes, celebration foods

## Next steps

1. Wire Vision API in `mockScan.ts` → real dish detection
2. Use `matchDishFromVisionResult()` to resolve calories
3. Expand beyond 10 countries incrementally
4. Add user "report wrong dish" flow to grow database
