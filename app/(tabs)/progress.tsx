import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Amiri_400Regular } from '@expo-google-fonts/amiri';
import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { PlayfairDisplay_700Bold } from '@expo-google-fonts/playfair-display';
import { Ionicons } from '@expo/vector-icons';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from 'react-native';

import { BottomNav } from '@/components/BottomNav';
import { CircularProgress } from '@/components/CircularProgress';
import { JuzProgressRow } from '@/components/JuzProgressRow';
import { ProgressStatCard } from '@/components/ProgressStatCard';
import { WeeklyChart } from '@/components/WeeklyChart';
import type { WeekDay } from '@/components/WeeklyChart';
import { darkTheme, lightTheme, spacing } from '@/constants/theme';

interface JuzBreakdownEntry {
  juz: number;
  surahCount: number;
  percent: number;
}

interface ProgressMockData {
  percent: number;
  ayahs: number;
  juzCount: number;
  surahCount: number;
  currentStreak: number;
  longestStreak: number;
  daysActive: number;
  weeklyData: WeekDay[];
  juzBreakdown: JuzBreakdownEntry[];
}

const mockData: ProgressMockData = {
  percent: 34,
  ayahs: 847,
  juzCount: 3,
  surahCount: 12,
  currentStreak: 12,
  longestStreak: 45,
  daysActive: 124,
  weeklyData: [
    { day: 'M', count: 12 },
    { day: 'T', count: 45 },
    { day: 'W', count: 30 },
    { day: 'T', count: 0 },
    { day: 'F', count: 15 },
    { day: 'S', count: 50, isToday: true },
    { day: 'S', count: 0 },
  ],
  juzBreakdown: [
    { juz: 1, surahCount: 2, percent: 100 },
    { juz: 2, surahCount: 1, percent: 85 },
    { juz: 30, surahCount: 37, percent: 42 },
  ],
};

export default function ProgressScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    PlayfairDisplay_700Bold,
    Amiri_400Regular,
  });

  useEffect(() => {
    if (!fontsLoaded) return;
  }, [fontsLoaded]);

  if (!fontsLoaded) return <View style={[styles.loadingContainer, { backgroundColor: theme.bg }]} />;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar translucent style={colorScheme === 'dark' ? 'light' : 'dark'} />

      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity style={styles.menuButton} accessibilityRole="button" accessibilityLabel="Menu">
          <Ionicons name="menu" size={24} color={theme.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: theme.gold }]}>Progress</Text>
          <Text style={[styles.headerSubtitle, { color: theme.textMuted }]}>Your memorization journey</Text>
        </View>
        <View style={styles.menuButton} />
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.progressSection}>
          <CircularProgress
            percent={mockData.percent}
            size={200}
            strokeWidth={10}
            color={theme.gold}
            bgColor={theme.progressTrack}
            label="of Quran"
            theme={theme}
          />
          <Text style={[styles.summaryText, { color: theme.textMuted }]}>
            {`${mockData.ayahs} ayahs · ${mockData.juzCount} Juz · ${mockData.surahCount} surahs`}
          </Text>
        </View>

        <View style={styles.streakRow}>
          <ProgressStatCard
            icon="flame"
            value={mockData.currentStreak}
            label="Current Streak"
            theme={theme}
          />
          <ProgressStatCard
            icon="trophy"
            value={mockData.longestStreak}
            label="Longest Streak"
            theme={theme}
          />
          <ProgressStatCard
            icon="calendar"
            value={mockData.daysActive}
            label="Days Active"
            theme={theme}
          />
        </View>

        <View style={[styles.sectionCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.sectionLabel, { color: theme.text }]}>THIS WEEK</Text>
          <WeeklyChart data={mockData.weeklyData} theme={theme} />
        </View>

        <View style={[styles.sectionCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.sectionLabel, { color: theme.text }]}>JUZ BREAKDOWN</Text>
          {mockData.juzBreakdown.map((entry) => (
            <JuzProgressRow
              key={entry.juz}
              juz={entry.juz}
              surahCount={entry.surahCount}
              percent={entry.percent}
              theme={theme}
            />
          ))}
        </View>
      </ScrollView>

      <BottomNav theme={theme} activeTab="progress" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    borderBottomWidth: 1,
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  menuButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  headerCenter: {
    alignItems: 'center',
    flex: 1,
  },
  headerTitle: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 22,
  },
  headerSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginTop: 2,
  },
  contentContainer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: 96,
  },
  progressSection: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  summaryText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    marginTop: spacing.md,
  },
  streakRow: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    marginHorizontal: -4,
  },
  sectionCard: {
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  sectionLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
});
