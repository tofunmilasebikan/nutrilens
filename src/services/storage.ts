import AsyncStorage from '@react-native-async-storage/async-storage';
import { MealScan } from '../types';

const SCANS_KEY = '@nutrilens/scans';

export async function getScans(): Promise<MealScan[]> {
  try {
    const raw = await AsyncStorage.getItem(SCANS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as MealScan[];
  } catch {
    return [];
  }
}

export async function saveScan(scan: MealScan): Promise<void> {
  const scans = await getScans();
  scans.unshift(scan);
  await AsyncStorage.setItem(SCANS_KEY, JSON.stringify(scans));
}

export async function getScanById(id: string): Promise<MealScan | null> {
  const scans = await getScans();
  return scans.find((s) => s.id === id) ?? null;
}

export async function clearAllScans(): Promise<void> {
  await AsyncStorage.removeItem(SCANS_KEY);
}
