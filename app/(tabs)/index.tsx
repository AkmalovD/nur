import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Amiri_400Regular } from '@expo-google-fonts/amiri';
import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { PlayfairDisplay_700Bold } from '@expo-google-fonts/playfair-display';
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
import { GoalCard } from '@/components/GoalCard';
import { StatCard } from '@/components/StatCard';
import { SurahChip } from '@/components/SurahChip';
import { darkTheme, lightTheme, spacing } from '@/constants/theme';

interface Surah {
  id: number;
  arabic: string;
  transliteration: string;
  status: 'memorized' | 'in-progress' | 'not-started';
}

interface LandingMockData {
  userName: string;
  hijriDate: string;
  gregorianDate: string;
  progressPercent: number;
  streak: number;
  ayahsMemorized: number;
  juzCompleted: number;
  todayGoalTotal: number;
  todayGoalDone: number;
  recentSurahs: Surah[];
}

const mockData: LandingMockData = {
  userName: 'Ahmad',
  hijriDate: '22 Shawwal 1446',
  gregorianDate: 'Wednesday, April 23',
  progressPercent: 34,
  streak: 12,
  ayahsMemorized: 847,
  juzCompleted: 3,
  todayGoalTotal: 8,
  todayGoalDone: 5,
  recentSurahs: [
    { id: 1, arabic: 'الفاتحة', transliteration: 'Al-Fatihah', status: 'memorized' },
    { id: 2, arabic: 'البقرة', transliteration: 'Al-Baqarah', status: 'in-progress' },
    { id: 3, arabic: 'آل عمران', transliteration: 'Ali Imran', status: 'in-progress' },
    { id: 4, arabic: 'النساء', transliteration: 'An-Nisa', status: 'not-started' },
    { id: 5, arabic: 'المائدة', transliteration: 'Al-Maidah', status: 'not-started' },
  ],
};

export default function LandingTabScreen() {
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

  if (!fontsLoaded) {
    return <View style={[styles.loadingContainer, { backgroundColor: theme.bg }]} />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar translucent style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.bismillah, { color: theme.gold }]}>بِسْمِ اللَّهِ</Text>
          <Text style={[styles.greeting, { color: theme.text }]}>{`Peace be upon you, ${mockData.userName}`}</Text>
          <Text style={[styles.date, { color: theme.textMuted }]}>{`${mockData.gregorianDate}, ${mockData.hijriDate}`}</Text>
        </View>

        <View style={styles.progressSection}>
          <CircularProgress
            percent={mockData.progressPercent}
            size={200}
            strokeWidth={10}
            color={theme.gold}
            bgColor={theme.progressTrack}
            label="of Quran memorized"
            theme={theme}
          />
        </View>

        <View style={styles.statsRow}>
          <StatCard icon="🔥" value={String(mockData.streak)} label="Streak" theme={theme} />
          <StatCard icon="📖" value={String(mockData.ayahsMemorized)} label="Ayahs" theme={theme} />
          <StatCard icon="✦" value={String(mockData.juzCompleted)} label="Juz" theme={theme} />
        </View>

        <View style={styles.goalSection}>
          <GoalCard
            done={mockData.todayGoalDone}
            total={mockData.todayGoalTotal}
            theme={theme}
            onPress={() => undefined}
          />
        </View>

        <View style={styles.recentSection}>
          <Text style={[styles.recentTitle, { color: theme.text }]}>Recent Surahs</Text>
          <ScrollView
            horizontal
            contentContainerStyle={styles.recentList}
            showsHorizontalScrollIndicator={false}>
            {mockData.recentSurahs.map((surah) => (
              <TouchableOpacity activeOpacity={0.85} key={surah.id}>
                <SurahChip
                  arabic={surah.arabic}
                  transliteration={surah.transliteration}
                  status={surah.status}
                  theme={theme}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      <BottomNav theme={theme} />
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
  contentContainer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: 80,
  },
  header: {
    alignItems: 'center',
  },
  bismillah: {
    fontFamily: 'Amiri_400Regular',
    fontSize: 26,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  greeting: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
    marginTop: spacing.sm,
  },
  date: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    marginTop: spacing.xs,
  },
  progressSection: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: spacing.lg,
  },
  goalSection: {
    marginTop: spacing.lg,
  },
  recentSection: {
    marginTop: spacing.lg,
  },
  recentTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    marginBottom: spacing.sm,
  },
  recentList: {
    paddingRight: spacing.md,
  },
});
