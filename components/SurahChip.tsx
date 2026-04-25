import { StyleSheet, Text, View } from 'react-native';

import type { LandingTheme } from '@/constants/theme';

interface SurahChipProps {
  arabic: string;
  transliteration: string;
  status: 'memorized' | 'in-progress' | 'not-started';
  theme: LandingTheme;
}

const statusPalette = {
  memorized: '#4CAF50',
  'in-progress': 'gold',
  'not-started': 'muted',
} as const;

export function SurahChip({ arabic, transliteration, status, theme }: SurahChipProps) {
  const dotColor =
    statusPalette[status] === 'gold'
      ? theme.gold
      : statusPalette[status] === 'muted'
        ? theme.textMuted
        : statusPalette[status];

  return (
    <View style={[styles.chip, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <View>
        <Text style={[styles.arabic, { color: theme.text }]}>{arabic}</Text>
        <Text style={[styles.transliteration, { color: theme.textMuted }]}>{transliteration}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    marginRight: 8,
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  dot: {
    borderRadius: 999,
    height: 6,
    marginRight: 8,
    width: 6,
  },
  arabic: {
    fontFamily: 'Amiri_400Regular',
    fontSize: 15,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  transliteration: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    marginTop: 2,
  },
});
