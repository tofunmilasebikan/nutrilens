# NutriLens

Scan your meal. Understand your plate.

NutriLens is a React Native (Expo) food scanning app that estimates calories and macros from meal photos, with a **Plate Heatmap** overlay showing where calories come from on your plate.

## Tech Stack

- React Native + Expo (SDK 56)
- TypeScript
- Expo Router (file-based navigation)
- AsyncStorage (local scan history)

## Run on Your Phone (Expo Go)

1. Install **Expo Go** on your iPhone or Android device.
2. From the project folder, start the dev server:

```bash
npm start
```

3. Scan the QR code with your phone camera (iOS) or the Expo Go app (Android).
4. Make sure your phone and computer are on the same Wi‑Fi network.

## Project Structure

```
app/                    # Screens (Expo Router)
  (tabs)/               # Home, History, Settings
  scan.tsx              # Scan Food
  scan-result.tsx       # Scan Result + Plate Heatmap
  meal/[id].tsx         # Meal Details
src/
  components/           # UI + PlateHeatmap, cards, badges
  constants/theme.ts    # Colors, typography, spacing
  context/ScanContext.tsx
  services/             # mockScan, storage
  types/                # MealScan, FoodItem, HeatmapZone, etc.
  utils/date.ts
```

## MVP Flow

1. **Home** → Tap Scan Food
2. **Scan** → Take/upload photo → Analyze
3. **Loading** → "Analyzing your plate…"
4. **Result** → Plate Heatmap, calories, macros, detected items
5. **Save Scan** → Stored locally
6. **History** → Scans grouped by date
7. **Meal Details** → Full breakdown from a saved scan

## Future

- Login / auth (user-specific history, cloud sync)
- Real AI food analysis API
- Barcode scanning (packaged foods)
- Daily calorie goal
