import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../src/components/ui/ScreenContainer';
import { Button } from '../src/components/ui/Button';
import { LoadingOverlay } from '../src/components/ui/LoadingOverlay';
import { ErrorState } from '../src/components/ui/ErrorState';
import { analyzeFoodImage } from '../src/services/mockScan';
import { colors, radius, spacing, typography } from '../src/constants/theme';

export default function ScanScreen() {
  const router = useRouter();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pickImage = async (useCamera: boolean) => {
    setError(null);
    const permission = useCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission needed',
        `Please allow ${useCamera ? 'camera' : 'photo library'} access to scan your food.`,
      );
      return;
    }

    const result = useCamera
      ? await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.85,
        })
      : await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.85,
        });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleAnalyze = async () => {
    if (!imageUri) return;
    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await analyzeFoodImage(imageUri);
      router.replace({
        pathname: '/scan-result',
        params: { scanData: JSON.stringify(result) },
      });
    } catch {
      setError('We could not analyze your plate. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <ScreenContainer scroll={false} contentStyle={styles.content}>
      <LoadingOverlay visible={isAnalyzing} />

      <View style={styles.preview}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.placeholder}>
            <View style={styles.placeholderIcon}>
              <Ionicons name="camera-outline" size={40} color={colors.accentMuted} />
            </View>
            <Text style={styles.placeholderTitle}>Capture your plate</Text>
            <Text style={styles.placeholderText}>
              Take a photo or upload an image of your meal
            </Text>
          </View>
        )}
      </View>

      {error && (
        <ErrorState message={error} onRetry={handleAnalyze} />
      )}

      <View style={styles.actions}>
        <View style={styles.row}>
          <Button
            label="Take Photo"
            onPress={() => pickImage(true)}
            variant="secondary"
            style={styles.halfButton}
          />
          <Button
            label="Upload Image"
            onPress={() => pickImage(false)}
            variant="secondary"
            style={styles.halfButton}
          />
        </View>
        <Button
          label="Analyze"
          onPress={handleAnalyze}
          disabled={!imageUri}
          loading={isAnalyzing}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: spacing.md,
  },
  preview: {
    flex: 1,
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginBottom: spacing.lg,
    minHeight: 320,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  placeholderIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.backgroundWarm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  placeholderTitle: {
    ...typography.heading,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  placeholderText: {
    ...typography.bodySmall,
    color: colors.textMuted,
    textAlign: 'center',
  },
  actions: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  halfButton: {
    flex: 1,
  },
});
