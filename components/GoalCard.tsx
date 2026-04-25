import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { LandingTheme } from '@/constants/theme';

interface GoalCardProps {
  done: number;
  total: number;
  theme: LandingTheme;
  onPress: () => void;
}

export function GoalCard({ done, total, theme, onPress }: GoalCardProps) {
  const progress = total > 0 ? Math.min(done / total, 1) : 0;
  const progressPercent = `${progress * 100}%`;

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Text style={[styles.title, { color: theme.text }]}>Today&apos;s Goal</Text>
      <Text style={[styles.subtitle, { color: theme.textMuted }]}>{`${done} of ${total} ayahs reviewed`}</Text>

      <View style={[styles.track, { backgroundColor: theme.progressTrack }]}>
        <LinearGradient
          colors={['#C9A84C', '#FFD700']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.fill, { width: progressPercent }]}
        />
      </View>

      <Pressable accessibilityRole="button" onPress={onPress} style={styles.buttonPressable}>
        <LinearGradient
          colors={['#C9A84C', '#FFD700']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.button}>
          <Text style={styles.buttonText}>Start Review Session -&gt;</Text>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  },
  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    marginTop: 6,
  },
  track: {
    borderRadius: 999,
    height: 6,
    marginTop: 12,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 999,
    height: '100%',
  },
  buttonPressable: {
    marginTop: 12,
  },
  button: {
    borderRadius: 8,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
  },
});
