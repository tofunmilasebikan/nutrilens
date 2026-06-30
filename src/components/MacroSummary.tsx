import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from './ui/Card';
import { colors, spacing, typography } from '../constants/theme';

interface MacroSummaryProps {
  protein: number;
  carbs: number;
  fat: number;
  compact?: boolean;
}

const macroConfig = [
  { key: 'protein', label: 'Protein', value: (p: number) => p, unit: 'g', color: colors.accent },
  { key: 'carbs', label: 'Carbs', value: (_: number, c: number) => c, unit: 'g', color: colors.sage },
  { key: 'fat', label: 'Fat', value: (_: number, __: number, f: number) => f, unit: 'g', color: colors.lime },
] as const;

export function MacroSummary({ protein, carbs, fat, compact = false }: MacroSummaryProps) {
  const values = [protein, carbs, fat];

  if (compact) {
    return (
      <Text style={styles.compact}>
        Protein: {protein}g • Carbs: {carbs}g • Fat: {fat}g
      </Text>
    );
  }

  return (
    <View style={styles.row}>
      {macroConfig.map((macro, i) => (
        <Card key={macro.key} style={styles.card} elevated={false}>
          <View style={[styles.indicator, { backgroundColor: macro.color }]} />
          <Text style={styles.value}>
            {values[i]}
            <Text style={styles.unit}>{macro.unit}</Text>
          </Text>
          <Text style={styles.label}>{macro.label}</Text>
        </Card>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  card: {
    flex: 1,
    padding: 14,
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
  },
  indicator: {
    width: 24,
    height: 3,
    borderRadius: 2,
    marginBottom: 8,
  },
  value: {
    ...typography.heading,
    fontSize: 22,
    color: colors.textPrimary,
  },
  unit: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textMuted,
  },
  label: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  compact: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
});
