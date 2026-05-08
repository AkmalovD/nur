import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { LandingTheme } from '@/constants/theme';
import { radius, spacing } from '@/constants/theme';

export interface WeekDay {
  day: string;
  count: number;
  isToday?: boolean;
}

interface WeeklyChartProps {
  data: WeekDay[];
  theme: LandingTheme;
}

const BAR_MAX_HEIGHT = 80;

export function WeeklyChart({ data, theme }: WeeklyChartProps) {
  const maxCount = useMemo(() => Math.max(...data.map((d) => d.count), 1), [data]);

  return (
    <View style={styles.container}>
      {data.map((item, index) => {
        const barHeight = Math.max((item.count / maxCount) * BAR_MAX_HEIGHT, item.count > 0 ? 4 : 0);
        const isActive = item.isToday;
        const barColor = isActive ? theme.gold : theme.progressTrack;
        const countColor = isActive ? theme.gold : theme.textMuted;

        return (
          <View key={index} style={styles.column}>
            <Text style={[styles.countLabel, { color: countColor }]}>
              {item.count > 0 ? item.count : '0'}
            </Text>
            <View style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: barHeight,
                    backgroundColor: barColor,
                    borderRadius: radius.sm,
                  },
                ]}
              />
            </View>
            <Text style={[styles.dayLabel, { color: theme.textMuted }]}>{item.day}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.sm,
  },
  column: {
    alignItems: 'center',
    flex: 1,
  },
  countLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    marginBottom: spacing.xs,
  },
  barWrapper: {
    alignItems: 'center',
    height: BAR_MAX_HEIGHT,
    justifyContent: 'flex-end',
    width: 28,
  },
  bar: {
    width: 28,
  },
  dayLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    marginTop: spacing.xs,
  },
});
