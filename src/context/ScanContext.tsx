import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { MealScan } from '../types';
import * as storage from '../services/storage';

interface ScanContextValue {
  scans: MealScan[];
  isLoading: boolean;
  refreshScans: () => Promise<void>;
  addScan: (scan: MealScan) => Promise<void>;
  clearHistory: () => Promise<void>;
}

const ScanContext = createContext<ScanContextValue | null>(null);

export function ScanProvider({ children }: { children: React.ReactNode }) {
  const [scans, setScans] = useState<MealScan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshScans = useCallback(async () => {
    setIsLoading(true);
    const data = await storage.getScans();
    setScans(data);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    refreshScans();
  }, [refreshScans]);

  const addScan = useCallback(
    async (scan: MealScan) => {
      await storage.saveScan(scan);
      await refreshScans();
    },
    [refreshScans],
  );

  const clearHistory = useCallback(async () => {
    await storage.clearAllScans();
    setScans([]);
  }, []);

  return (
    <ScanContext.Provider value={{ scans, isLoading, refreshScans, addScan, clearHistory }}>
      {children}
    </ScanContext.Provider>
  );
}

export function useScans() {
  const ctx = useContext(ScanContext);
  if (!ctx) throw new Error('useScans must be used within ScanProvider');
  return ctx;
}
