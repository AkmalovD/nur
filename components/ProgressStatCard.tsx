import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import type { LandingTheme } from '@/constants/theme';
import { radius, spacing } from '@/constants/theme';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

interface ProgressStatCardProps {
  icon: IoniconName;
  value: string | number;
  label: string;
  theme: LandingTheme;
}

export function ProgressStatCard({ icon, value, label, theme }: ProgressStatCardProps) {
  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Ionicons name={icon} size={22} color={theme.gold} style={styles.icon} />
      <Text style={[styles.value, { color: theme.gold }]}>{value}</Text>
      <Text style={[styles.label, { color: theme.textMuted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  icon: {
    marginBottom: spacing.xs,
  },
  value: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 26,
    lineHeight: 32,
  },
  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 0.5,
    marginTop: 2,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});
