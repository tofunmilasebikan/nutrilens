import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '../src/components/ui/ScreenContainer';
import { Button } from '../src/components/ui/Button';
import { PlateHeatmap } from '../src/components/PlateHeatmap';
import { MacroSummary } from '../src/components/MacroSummary';
import { FoodItemCard } from '../src/components/FoodItemCard';
import { EstimateQualityBadge } from '../src/components/EstimateQualityBadge';
import { ErrorState } from '../src/components/ui/ErrorState';
import { useScans } from '../src/context/ScanContext';
import { MealScan } from '../src/types';
import { colors, spacing, typography } from '../src/constants/theme';

export default function ScanResultScreen() {
  const router = useRouter();
  const { scanData } = useLocalSearchParams<{ scanData: string }>();
  const { addScan } = useScans();
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const scan = useMemo<MealScan | null>(() => {
    try {
      return scanData ? (JSON.parse(scanData) as MealScan) : null;
    } catch {
      return null;
    }
  }, [scanData]);

  if (!scan) {
    return (
      <ScreenContainer scroll={false} contentStyle={styles.errorContainer}>
        <ErrorState
          message="Scan data is missing. Please scan your food again."
          onRetry={() => router.replace('/scan')}
        />
      </ScreenContainer>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    try {
      await addScan(scan);
      setSaved(true);
      Alert.alert('Saved', 'Your scan has been added to History.', [
        { text: 'View History', onPress: () => router.replace('/history') },
        { text: 'Done', style: 'cancel' },
      ]);
    } catch {
      Alert.alert('Error', 'Could not save scan. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenContainer contentStyle={styles.content}>
      <PlateHeatmap imageUri={scan.imageUri} zones={scan.heatmapZones} height={300} />

      <View style={styles.calorieBlock}>
        <Text style={styles.calorieLabel}>Estimated calories</Text>
        <Text style={styles.calorieValue}>{scan.totalCalories}</Text>
        <EstimateQualityBadge quality={scan.estimateQuality} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Macro summary</Text>
        <MacroSummary
          protein={scan.totalProtein}
          carbs={scan.totalCarbs}
          fat={scan.totalFat}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Detected items</Text>
        {scan.items.map((item, index) => (
          <FoodItemCard key={item.id} item={item} index={index} />
        ))}
      </View>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalMacros}>
          {scan.totalCalories} cal • {scan.totalProtein}g protein • {scan.totalCarbs}g carbs •{' '}
          {scan.totalFat}g fat
        </Text>
      </View>

      <Button
        label={saved ? 'Saved to History' : 'Save Scan'}
        onPress={handleSave}
        disabled={saved}
        loading={saving}
        style={styles.saveButton}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.md,
    gap: spacing.lg,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  calorieBlock: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  calorieLabel: {
    ...typography.label,
    color: colors.textMuted,
  },
  calorieValue: {
    ...typography.hero,
    color: colors.textPrimary,
    fontSize: 64,
    lineHeight: 72,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.heading,
    color: colors.textPrimary,
  },
  totalRow: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  totalLabel: {
    ...typography.label,
    color: colors.textMuted,
    marginBottom: 4,
  },
  totalMacros: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  saveButton: {
    marginTop: spacing.sm,
  },
});
