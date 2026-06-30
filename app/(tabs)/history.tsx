import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '../../src/components/ui/ScreenContainer';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { ScanHistoryCard } from '../../src/components/ScanHistoryCard';
import { useScans } from '../../src/context/ScanContext';
import { groupScansByDate, formatDateHeader } from '../../src/utils/date';
import { colors, spacing, typography } from '../../src/constants/theme';

export default function HistoryScreen() {
  const router = useRouter();
  const { scans, isLoading, refreshScans } = useScans();
  const grouped = groupScansByDate(scans);

  useEffect(() => {
    refreshScans();
  }, [refreshScans]);

  if (!isLoading && scans.length === 0) {
    return (
      <ScreenContainer scroll={false} contentStyle={styles.emptyContainer}>
        <EmptyState
          icon="albums-outline"
          title="No saved scans"
          message="Your food scan history will appear here after you save a scan."
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer contentStyle={styles.content}>
      {grouped.map((group) => (
        <View key={group.date} style={styles.group}>
          <Text style={styles.dateHeader}>{formatDateHeader(group.date)}</Text>
          {group.scans.map((scan) => (
            <ScanHistoryCard
              key={scan.id}
              scan={scan}
              onPress={() => router.push(`/meal/${scan.id}`)}
            />
          ))}
        </View>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  group: {
    marginBottom: spacing.lg,
  },
  dateHeader: {
    ...typography.label,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
});
