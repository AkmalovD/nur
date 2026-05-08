import { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Amiri_400Regular } from '@expo-google-fonts/amiri';
import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';
import {
  SafeAreaView,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useColorScheme,
} from 'react-native';

import { BottomNav } from '@/components/BottomNav';
import { SurahCard } from '@/components/SurahCard';
import { darkTheme, lightTheme, radius, spacing } from '@/constants/theme';
import {
  SURAHS,
  getMemorizedCount,
  getSurahsByJuz,
  type JuzSection,
  type SurahEntry,
  type SurahStatus,
} from '@/constants/surahData';

type FilterOption = 'all' | SurahStatus;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'not-started', label: 'Not Started' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'memorized', label: 'Memorized' },
];

export default function SurahsScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Amiri_400Regular,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const memorizedCount = useMemo(() => getMemorizedCount(), []);

  const filteredSections = useMemo<JuzSection[]>(() => {
    const query = searchQuery.toLowerCase().trim();

    const filtered = SURAHS.filter((s) => {
      const matchesFilter = activeFilter === 'all' || s.status === activeFilter;
      const matchesSearch =
        query.length === 0 ||
        s.transliteration.toLowerCase().includes(query) ||
        s.arabicName.includes(query) ||
        String(s.id).includes(query);
      return matchesFilter && matchesSearch;
    });

    const juzMap = new Map<number, SurahEntry[]>();
    for (const surah of filtered) {
      const existing = juzMap.get(surah.juz);
      if (existing) {
        existing.push(surah);
      } else {
        juzMap.set(surah.juz, [surah]);
      }
    }

    return Array.from(juzMap.entries())
      .sort(([a], [b]) => a - b)
      .map(([juz, data]) => ({ juz, data }));
  }, [searchQuery, activeFilter]);

  const allJuzSections = useMemo(() => getSurahsByJuz(), []);

  if (!fontsLoaded) {
    return <View style={[styles.loading, { backgroundColor: theme.bg }]} />;
  }

  function renderSectionHeader({ section }: { section: JuzSection }) {
    const allInJuz = allJuzSections.find((j) => j.juz === section.juz);
    const totalInJuz = allInJuz?.data.length ?? section.data.length;
    const memorizedInJuz = (allInJuz?.data ?? section.data).filter(
      (s) => s.status === 'memorized',
    ).length;
    const progress = totalInJuz > 0 ? memorizedInJuz / totalInJuz : 0;

    return (
      <View style={styles.sectionHeaderWrapper}>
        <View style={[styles.sectionHeader, { backgroundColor: theme.bg }]}>
          <Text style={[styles.juzLabel, { color: theme.text }]}>Juz {section.juz}</Text>
          <View style={styles.juzProgress}>
            <Text style={[styles.juzCount, { color: theme.textMuted }]}>
              {memorizedInJuz} / {totalInJuz}
            </Text>
            <View style={[styles.progressTrack, { backgroundColor: theme.progressTrack }]}>
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: theme.gold, width: `${progress * 100}%` },
                ]}
              />
            </View>
          </View>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
      </View>
    );
  }

  function renderItem({ item }: { item: SurahEntry }) {
    return <SurahCard surah={item} theme={theme} />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar translucent style={colorScheme === 'dark' ? 'light' : 'dark'} />

      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <View style={[styles.memorizedPill, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.memorizedPillText, { color: theme.gold }]}>
            {memorizedCount} / {SURAHS.length} Memorized
          </Text>
        </View>
        <Text style={[styles.title, { color: theme.text }]}>Surahs</Text>
        <View style={[styles.filterIconBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.filterIconText, { color: theme.textMuted }]}>{'= ='}</Text>
        </View>
      </View>

      <View style={[styles.searchBar, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.searchIcon, { color: theme.textMuted }]}>Q</Text>
        <TextInput
          style={[styles.searchInput, { color: theme.text, fontFamily: 'Inter_400Regular' }]}
          placeholder="Search surah..."
          placeholderTextColor={theme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
      </View>

      <View style={styles.filterRow}>
        {FILTER_OPTIONS.map((opt) => {
          const isActive = activeFilter === opt.id;
          return (
            <TouchableOpacity
              key={opt.id}
              activeOpacity={0.8}
              onPress={() => setActiveFilter(opt.id)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: isActive ? theme.gold : theme.surface,
                  borderColor: isActive ? theme.gold : theme.border,
                },
              ]}>
              <Text
                style={[
                  styles.filterChipText,
                  { color: isActive ? '#FFFFFF' : theme.textMuted },
                ]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <SectionList<SurahEntry, JuzSection>
        sections={filteredSections}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>No surahs found</Text>
          </View>
        }
      />

      <BottomNav theme={theme} activeTab="surahs" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loading: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  memorizedPill: {
    borderRadius: radius.full,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  memorizedPillText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
  },
  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 20,
  },
  filterIconBox: {
    alignItems: 'center',
    borderRadius: radius.sm,
    borderWidth: 1,
    height: 30,
    justifyContent: 'center',
    width: 30,
  },
  filterIconText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1,
  },
  searchBar: {
    alignItems: 'center',
    borderRadius: radius.full,
    borderWidth: 1,
    flexDirection: 'row',
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  searchIcon: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  filterChip: {
    borderRadius: radius.full,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  filterChipText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: 80,
    paddingTop: spacing.sm,
  },
  sectionHeaderWrapper: {
    marginBottom: spacing.sm,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  juzLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
  },
  juzProgress: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  juzCount: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
  },
  progressTrack: {
    borderRadius: radius.full,
    height: 4,
    overflow: 'hidden',
    width: 60,
  },
  progressFill: {
    borderRadius: radius.full,
    height: '100%',
  },
  divider: {
    height: 1,
    marginTop: spacing.xs,
  },
  emptyBox: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
  },
});
