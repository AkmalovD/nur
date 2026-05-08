import { StyleSheet, Text, View } from 'react-native';

import type { LandingTheme } from '@/constants/theme';
import { radius, spacing } from '@/constants/theme';
import type { SurahEntry } from '@/constants/surahData';

interface SurahCardProps {
  surah: SurahEntry;
  theme: LandingTheme;
}

const STATUS_COLORS = {
  memorized: { badge: '#4CAF50', badgeBg: '#E8F5E9', border: '#C9A84C', accent: '#C9A84C' },
  'in-progress': { badge: '#B8860B', badgeBg: '#FFF8E1', border: '#E8C96A', accent: '#E8A838' },
  'not-started': { badge: '#888888', badgeBg: '#F0F0F0', border: '#DDDDDD', accent: '#DDDDDD' },
};

const STATUS_LABELS = {
  memorized: 'Memorized',
  'in-progress': 'In Progress',
  'not-started': 'Not Started',
};

export function SurahCard({ surah, theme }: SurahCardProps) {
  const colors = STATUS_COLORS[surah.status];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: colors.border,
        },
      ]}>
      <View style={[styles.accentBar, { backgroundColor: colors.accent }]} />

      <View style={styles.row}>
        <View style={[styles.numberCircle, { borderColor: colors.border }]}>
          <Text style={[styles.numberText, { color: theme.textMuted }]}>{surah.id}</Text>
        </View>

        <View style={styles.center}>
          <Text style={[styles.arabicName, { color: theme.text }]}>{surah.arabicName}</Text>
          <Text style={[styles.transliteration, { color: theme.text }]}>{surah.transliteration}</Text>
          <Text style={[styles.ayahCount, { color: theme.textMuted }]}>{surah.ayahCount} Ayahs</Text>
        </View>

        <View style={[styles.badge, { backgroundColor: colors.badgeBg }]}>
          <Text style={[styles.badgeText, { color: colors.badge }]}>{STATUS_LABELS[surah.status]}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.md,
    borderWidth: 1,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  accentBar: {
    height: 3,
    width: '100%',
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  numberCircle: {
    alignItems: 'center',
    borderRadius: radius.full,
    borderWidth: 1,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  numberText: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
  },
  center: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: spacing.sm,
  },
  arabicName: {
    fontFamily: 'Amiri_400Regular',
    fontSize: 26,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  transliteration: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    marginTop: 2,
    textAlign: 'center',
  },
  ayahCount: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    marginTop: 2,
    textAlign: 'center',
  },
  badge: {
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
  },
});
