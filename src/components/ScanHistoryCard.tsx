import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MealScan } from '../types';
import { MacroSummary } from './MacroSummary';
import { EstimateQualityBadge } from './EstimateQualityBadge';
import { colors, radius, shadows, spacing, typography } from '../constants/theme';

interface ScanHistoryCardProps {
  scan: MealScan;
  onPress: () => void;
}

export function ScanHistoryCard({ scan, onPress }: ScanHistoryCardProps) {
  const foodSummary = scan.items.map((i) => i.name).join(', ');

  return (
    <TouchableOpacity style={[styles.card, shadows.soft]} onPress={onPress} activeOpacity={0.9}>
      <Image source={{ uri: scan.imageUri }} style={styles.thumbnail} />
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.mealType}>{scan.mealType}</Text>
          <Text style={styles.calories}>{scan.totalCalories} cal</Text>
        </View>
        <Text style={styles.foods} numberOfLines={2}>
          {foodSummary}
        </Text>
        <MacroSummary
          protein={scan.totalProtein}
          carbs={scan.totalCarbs}
          fat={scan.totalFat}
          compact
        />
        <View style={styles.badgeWrap}>
          <EstimateQualityBadge quality={scan.estimateQuality} size="sm" />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  thumbnail: {
    width: 96,
    height: '100%',
    minHeight: 120,
    backgroundColor: colors.backgroundWarm,
  },
  content: {
    flex: 1,
    padding: 14,
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mealType: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  calories: {
    ...typography.bodySmall,
    fontWeight: '700',
    color: colors.accent,
  },
  foods: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginVertical: 2,
  },
  badgeWrap: {
    marginTop: 4,
  },
});
