import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../../src/components/ui/ScreenContainer';
import { Button } from '../../src/components/ui/Button';
import { Card } from '../../src/components/ui/Card';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { MacroSummary } from '../../src/components/MacroSummary';
import { EstimateQualityBadge } from '../../src/components/EstimateQualityBadge';
import { useScans } from '../../src/context/ScanContext';
import { getTodayCalories, getTodayScans } from '../../src/utils/date';
import { colors, radius, shadows, spacing, typography } from '../../src/constants/theme';

export default function HomeScreen() {
  const router = useRouter();
  const { scans } = useScans();
  const todayScans = getTodayScans(scans);
  const todayCalories = getTodayCalories(scans);
  const recentScan = scans[0];

  return (
    <ScreenContainer contentStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <Ionicons name="leaf" size={22} color={colors.surface} />
          </View>
          <Text style={styles.logoText}>NutriLens</Text>
        </View>
        <Text style={styles.tagline}>Scan your meal. Understand your plate.</Text>
      </View>

      <Button
        label="Scan Food"
        onPress={() => router.push('/scan')}
        style={styles.scanButton}
      />

      <Card style={styles.statsCard}>
        <Text style={styles.statsLabel}>Today's estimated calories</Text>
        <Text style={styles.statsValue}>{todayCalories}</Text>
        <Text style={styles.statsSub}>
          {todayScans.length === 0
            ? 'No scans yet today'
            : `${todayScans.length} scan${todayScans.length === 1 ? '' : 's'} saved`}
        </Text>
      </Card>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's scans</Text>
        {todayScans.length === 0 ? (
          <EmptyState
            icon="camera-outline"
            title="No scans today"
            message="Tap Scan Food to analyze your first meal of the day."
          />
        ) : (
          todayScans.map((scan) => (
            <Card
              key={scan.id}
              style={styles.todayCard}
              elevated={false}
            >
              <View style={styles.todayRow}>
                <Image source={{ uri: scan.imageUri }} style={styles.todayThumb} />
                <View style={styles.todayInfo}>
                  <Text style={styles.todayMeal}>{scan.mealType}</Text>
                  <Text style={styles.todayCalories}>{scan.totalCalories} cal</Text>
                  <Text style={styles.todayFoods} numberOfLines={1}>
                    {scan.items.map((i) => i.name).join(', ')}
                  </Text>
                </View>
              </View>
            </Card>
          ))
        )}
      </View>

      {recentScan && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent scan</Text>
          <Card style={styles.recentCard}>
            <Image source={{ uri: recentScan.imageUri }} style={styles.recentImage} />
            <View style={styles.recentContent}>
              <Text style={styles.recentCalories}>{recentScan.totalCalories}</Text>
              <Text style={styles.recentCalLabel}>estimated calories</Text>
              <MacroSummary
                protein={recentScan.totalProtein}
                carbs={recentScan.totalCarbs}
                fat={recentScan.totalFat}
                compact
              />
              <View style={styles.recentBadge}>
                <EstimateQualityBadge quality={recentScan.estimateQuality} size="sm" />
              </View>
            </View>
          </Card>
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.lg,
  },
  header: {
    marginBottom: spacing.lg,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  logoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    ...typography.title,
    color: colors.textPrimary,
  },
  tagline: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  scanButton: {
    marginBottom: spacing.lg,
  },
  statsCard: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    backgroundColor: colors.surfaceElevated,
  },
  statsLabel: {
    ...typography.label,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  statsValue: {
    ...typography.hero,
    color: colors.accent,
    fontSize: 56,
  },
  statsSub: {
    ...typography.bodySmall,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  todayCard: {
    marginBottom: spacing.sm,
    padding: 12,
    backgroundColor: colors.surfaceElevated,
  },
  todayRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  todayThumb: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.backgroundWarm,
  },
  todayInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  todayMeal: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  todayCalories: {
    ...typography.caption,
    color: colors.accent,
    fontWeight: '700',
  },
  todayFoods: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  recentCard: {
    padding: 0,
    overflow: 'hidden',
    ...shadows.card,
  },
  recentImage: {
    width: '100%',
    height: 180,
    backgroundColor: colors.backgroundWarm,
  },
  recentContent: {
    padding: 20,
  },
  recentCalories: {
    ...typography.hero,
    fontSize: 42,
    color: colors.textPrimary,
  },
  recentCalLabel: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  recentBadge: {
    marginTop: spacing.sm,
  },
});
