import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';

import type { LandingTheme } from '@/constants/theme';
import { radius, spacing } from '@/constants/theme';

interface JuzProgressRowProps {
  juz: number;
  surahCount: number;
  percent: number;
  theme: LandingTheme;
}

export function JuzProgressRow({ juz, surahCount, percent, theme }: JuzProgressRowProps) {
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: percent,
      duration: 900,
      easing: Easing.out(Easing.quad),
      useNativeDriver: false,
    }).start();
  }, [animatedWidth, percent]);

  const widthInterpolated = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.container, { borderBottomColor: theme.border }]}>
      <View style={[styles.numberCircle, { borderColor: theme.border }]}>
        <Text style={[styles.numberText, { color: theme.textMuted }]}>{juz}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.topRow}>
          <View>
            <Text style={[styles.juzLabel, { color: theme.text }]}>{`Juz ${juz}`}</Text>
            <Text style={[styles.surahCount, { color: theme.textMuted }]}>
              {`${surahCount} ${surahCount === 1 ? 'Surah' : 'Surahs'}`}
            </Text>
          </View>
          <Text style={[styles.percentText, { color: theme.gold }]}>{`${percent}%`}</Text>
        </View>

        <View style={[styles.trackBg, { backgroundColor: theme.progressTrack }]}>
          <Animated.View
            style={[
              styles.trackFill,
              { backgroundColor: theme.gold, width: widthInterpolated },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderBottomWidth: 1,
    flexDirection: 'row',
    paddingVertical: spacing.md,
  },
  numberCircle: {
    alignItems: 'center',
    borderRadius: radius.full,
    borderWidth: 1,
    height: 36,
    justifyContent: 'center',
    marginRight: spacing.md,
    width: 36,
  },
  numberText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
  },
  body: {
    flex: 1,
  },
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  juzLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
  surahCount: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginTop: 2,
  },
  percentText: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 16,
  },
  trackBg: {
    borderRadius: radius.full,
    height: 6,
    overflow: 'hidden',
    width: '100%',
  },
  trackFill: {
    borderRadius: radius.full,
    height: '100%',
  },
});
