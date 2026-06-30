import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { ScreenContainer } from '../../src/components/ui/ScreenContainer';
import { Card } from '../../src/components/ui/Card';
import { Button } from '../../src/components/ui/Button';
import { useScans } from '../../src/context/ScanContext';
import { colors, spacing, typography } from '../../src/constants/theme';

export default function SettingsScreen() {
  const { clearHistory } = useScans();

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'This will permanently delete all saved scans. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: clearHistory,
        },
      ],
    );
  };

  return (
    <ScreenContainer contentStyle={styles.content}>
      <Card style={styles.card}>
        <Text style={styles.label}>Daily calorie goal</Text>
        <TextInput
          style={styles.input}
          placeholder="2,000"
          placeholderTextColor={colors.textMuted}
          keyboardType="numeric"
          editable={false}
        />
        <Text style={styles.hint}>Coming soon — set your daily target</Text>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Data</Text>
        <Button
          label="Clear History"
          onPress={handleClearHistory}
          variant="secondary"
        />
      </Card>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>About NutriLens</Text>
        <Text style={styles.body}>
          NutriLens estimates calories and macros from food photos using AI analysis.
          All values are approximations — not medical advice.
        </Text>
        <Text style={styles.version}>Version 1.0.0</Text>
      </Card>

      <Card style={[styles.card, styles.privacyCard]}>
        <Text style={styles.sectionTitle}>Privacy</Text>
        <Text style={styles.body}>
          Scans are estimated locally on your device for MVP. Your food photos and
          nutrition data stay on your phone until cloud sync is added.
        </Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  card: {
    gap: spacing.sm,
  },
  label: {
    ...typography.label,
    color: colors.textMuted,
  },
  input: {
    ...typography.body,
    backgroundColor: colors.backgroundWarm,
    borderRadius: 12,
    padding: 14,
    color: colors.textMuted,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
  },
  sectionTitle: {
    ...typography.heading,
    fontSize: 17,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  body: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  version: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  privacyCard: {
    backgroundColor: colors.surfaceElevated,
  },
});
