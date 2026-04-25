import { StyleSheet, Text, View } from 'react-native';

import type { LandingTheme } from '@/constants/theme';

interface StatCardProps {
  icon: string;
  value: string;
  label: string;
  theme: LandingTheme;
}

export function StatCard({ icon, value, label, theme }: StatCardProps) {
  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Text style={styles.iconText}>{icon}</Text>
      <Text style={[styles.valueText, { color: theme.gold }]}>{value}</Text>
      <Text style={[styles.labelText, { color: theme.textMuted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    marginHorizontal: 4,
    minHeight: 100,
    padding: 12,
  },
  iconText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
  valueText: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 22,
    marginTop: 8,
  },
  labelText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    marginTop: 4,
  },
});
