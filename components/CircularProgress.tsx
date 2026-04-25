import { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import type { LandingTheme } from '@/constants/theme';

interface CircularProgressProps {
  percent: number;
  size: number;
  strokeWidth: number;
  color: string;
  bgColor: string;
  label: string;
  theme: LandingTheme;
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function CircularProgress({
  percent,
  size,
  strokeWidth,
  color,
  bgColor,
  label,
  theme,
}: CircularProgressProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const clampedPercent = useMemo(() => Math.max(0, Math.min(100, percent)), [percent]);
  const radius = useMemo(() => (size - strokeWidth) / 2, [size, strokeWidth]);
  const circumference = useMemo(() => 2 * Math.PI * radius, [radius]);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: clampedPercent,
      duration: 1200,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, [animatedValue, clampedPercent]);

  const strokeDashoffset = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: [circumference, 0],
  });

  const shouldShowGlow = theme.bg === '#0A0A0A';

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        {shouldShowGlow ? (
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth + 4}
            fill="transparent"
            opacity={0.3}
          />
        ) : null}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={bgColor}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={styles.centerContent}>
        <Text style={[styles.percentText, { color: theme.gold }]}>{`${clampedPercent}%`}</Text>
        <Text style={[styles.labelText, { color: theme.textMuted }]}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
  },
  percentText: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 36,
  },
  labelText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    marginTop: 6,
  },
});
