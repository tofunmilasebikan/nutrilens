import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '../../src/components/ui/ScreenContainer';
import { PlateHeatmap } from '../../src/components/PlateHeatmap';
import { MacroSummary } from '../../src/components/MacroSummary';
import { FoodItemCard } from '../../src/components/FoodItemCard';
import { EstimateQualityBadge } from '../../src/components/EstimateQualityBadge';
import { LoadingOverlay } from '../../src/components/ui/LoadingOverlay';
import { ErrorState } from '../../src/components/ui/ErrorState';
import { getScanById } from '../../src/services/storage';
import { MealScan } from '../../src/types';
import { formatDateTime } from '../../src/utils/date';
import { colors, spacing, typography } from '../../src/constants/theme';

export default function MealDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [scan, setScan] = useState<MealScan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function load() {
      if (!id) {
        setError(true);
        setLoading(false);
        return;
      }
      const result = await getScanById(id);
      if (!result) {
        setError(true);
      } else {
        setScan(result);
      }
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) {
    return <LoadingOverlay visible message="Loading meal…" />;
  }

  if (error || !scan) {
    return (
      <ScreenContainer scroll={false} contentStyle={styles.errorContainer}>
        <ErrorState message="This meal could not be found." />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer contentStyle={styles.content}>
      <PlateHeatmap imageUri={scan.imageUri} zones={scan.heatmapZones} height={280} />

      <View style={styles.meta}>
        <Text style={styles.mealType}>{scan.mealType}</Text>
        <Text style={styles.dateTime}>{formatDateTime(scan.date)}</Text>
      </View>

      <View style={styles.calorieBlock}>
        <Text style={styles.calorieValue}>{scan.totalCalories}</Text>
        <Text style={styles.calorieLabel}>estimated calories</Text>
        <EstimateQualityBadge quality={scan.estimateQuality} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Macro breakdown</Text>
        <MacroSummary
          protein={scan.totalProtein}
          carbs={scan.totalCarbs}
          fat={scan.totalFat}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Food items</Text>
        {scan.items.map((item, index) => (
          <FoodItemCard key={item.id} item={item} index={index} />
        ))}
      </View>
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
  meta: {
    gap: 4,
  },
  mealType: {
    ...typography.heading,
    color: colors.textPrimary,
  },
  dateTime: {
    ...typography.bodySmall,
    color: colors.textMuted,
  },
  calorieBlock: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  calorieValue: {
    ...typography.hero,
    fontSize: 56,
    color: colors.accent,
  },
  calorieLabel: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.heading,
    color: colors.textPrimary,
  },
});
