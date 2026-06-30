import { MealScan } from '../types';

export function formatDateHeader(isoDate: string): string {
  const date = new Date(isoDate);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (isSameDay(date, today)) return 'Today';
  if (isSameDay(date, yesterday)) return 'Yesterday';

  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateTime(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isToday(isoDate: string): boolean {
  return isSameDay(new Date(isoDate), new Date());
}

export function groupScansByDate(scans: MealScan[]): { date: string; scans: MealScan[] }[] {
  const groups = new Map<string, MealScan[]>();

  for (const scan of scans) {
    const key = new Date(scan.date).toDateString();
    const existing = groups.get(key) ?? [];
    existing.push(scan);
    groups.set(key, existing);
  }

  return Array.from(groups.entries()).map(([_, groupScans]) => ({
    date: groupScans[0].date,
    scans: groupScans,
  }));
}

export function getTodayCalories(scans: MealScan[]): number {
  return scans
    .filter((s) => isToday(s.date))
    .reduce((sum, s) => sum + s.totalCalories, 0);
}

export function getTodayScans(scans: MealScan[]): MealScan[] {
  return scans.filter((s) => isToday(s.date));
}
