import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { EstimateQuality } from '../types';
import { colors, radius, typography } from '../constants/theme';

interface EstimateQualityBadgeProps {
  quality: EstimateQuality;
  size?: 'sm' | 'md';
}

const qualityConfig: Record<
  EstimateQuality,
  { label: string; bg: string; text: string; dot: string }
> = {
  High: {
    label: 'High estimate quality',
    bg: '#E8F3EA',
    text: colors.accent,
    dot: colors.accent,
  },
  Medium: {
    label: 'Medium estimate quality',
    bg: '#F5F0E6',
    text: colors.warning,
    dot: colors.warning,
  },
  Low: {
    label: 'Low estimate quality',
    bg: colors.errorBg,
    text: colors.error,
    dot: colors.error,
  },
};

export function EstimateQualityBadge({ quality, size = 'md' }: EstimateQualityBadgeProps) {
  const config = qualityConfig[quality];

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }, size === 'sm' && styles.badgeSm]}>
      <View style={[styles.dot, { backgroundColor: config.dot }]} />
      <Text style={[styles.label, { color: config.text }, size === 'sm' && styles.labelSm]}>
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
    gap: 6,
  },
  badgeSm: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    ...typography.caption,
    fontWeight: '600',
  },
  labelSm: {
    fontSize: 11,
  },
});
