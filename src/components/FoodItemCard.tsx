import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FoodItem } from '../types';
import { Card } from './ui/Card';
import { EstimateQualityBadge } from './EstimateQualityBadge';
import { colors, spacing, typography } from '../constants/theme';

interface FoodItemCardProps {
  item: FoodItem;
  index: number;
}

export function FoodItemCard({ item, index }: FoodItemCardProps) {
  return (
    <Card style={styles.card} elevated={false}>
      <View style={styles.header}>
        <View style={styles.indexBadge}>
          <Text style={styles.indexText}>{index + 1}</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.calories}>{item.calories} cal</Text>
        </View>
      </View>
      <Text style={styles.macros}>
        {item.protein}g protein • {item.carbs}g carbs • {item.fat}g fat
      </Text>
      <EstimateQualityBadge quality={item.estimateQuality} size="sm" />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.sm,
    backgroundColor: colors.surfaceElevated,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  indexBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexText: {
    ...typography.caption,
    color: colors.surface,
    fontWeight: '700',
  },
  headerText: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  calories: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.accent,
  },
  macros: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
});
