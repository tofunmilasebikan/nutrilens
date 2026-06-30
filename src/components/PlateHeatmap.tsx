import React, { useState } from 'react';
import { Image, LayoutChangeEvent, StyleSheet, View } from 'react-native';
import { HeatmapZone } from '../types';
import { colors, radius } from '../constants/theme';

interface PlateHeatmapProps {
  imageUri: string;
  zones: HeatmapZone[];
  height?: number;
}

function getHeatColor(intensity: number): string {
  if (intensity >= 0.75) return colors.heatGreen;
  if (intensity >= 0.5) return colors.heatTeal;
  return colors.heatBlue;
}

export function PlateHeatmap({ imageUri, zones, height = 280 }: PlateHeatmapProps) {
  const [layout, setLayout] = useState({ width: 0, height: 0 });

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height: h } = e.nativeEvent.layout;
    setLayout({ width, height: h });
  };

  return (
    <View style={[styles.container, { height }]} onLayout={onLayout}>
      <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />
      <View style={styles.overlay} pointerEvents="none">
        {layout.width > 0 &&
          zones.map((zone) => {
            const size = zone.radius * Math.min(layout.width, layout.height) * 2;
            const left = zone.x * layout.width - size / 2;
            const top = zone.y * layout.height - size / 2;

            return (
              <View
                key={zone.id}
                style={[
                  styles.zone,
                  {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    left,
                    top,
                    backgroundColor: getHeatColor(zone.intensity),
                    opacity: 0.35 + zone.intensity * 0.45,
                    transform: [{ scale: 1 + zone.intensity * 0.15 }],
                  },
                ]}
              />
            );
          })}
      </View>
      <View style={styles.vignette} pointerEvents="none" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: colors.backgroundWarm,
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  zone: {
    position: 'absolute',
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
  },
  vignette: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
});
