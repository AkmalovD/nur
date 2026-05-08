import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { LandingTheme } from '@/constants/theme';

export type ActiveTab = 'home' | 'surahs' | 'review' | 'progress';

interface NavItem {
  id: ActiveTab;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'surahs', label: 'Surahs' },
  { id: 'review', label: 'Review' },
  { id: 'progress', label: 'Progress' },
];

interface BottomNavProps {
  theme: LandingTheme;
  activeTab?: ActiveTab;
  onTabPress?: (tab: ActiveTab) => void;
}

export function BottomNav({ theme, activeTab = 'home', onTabPress }: BottomNavProps) {
  return (
    <View style={[styles.container, { backgroundColor: theme.bgDeep, borderTopColor: theme.border }]}>
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeTab;
        const tintColor = isActive ? theme.gold : theme.textMuted;

        return (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={item.label}
            style={styles.item}
            onPress={() => onTabPress?.(item.id)}>
            <View style={[styles.iconBox, isActive && { backgroundColor: theme.gold }]}>
              <Text style={[styles.iconLabel, { color: isActive ? '#FFFFFF' : theme.textMuted }]}>
                {item.label.slice(0, 2)}
              </Text>
            </View>
            <Text style={[styles.label, { color: tintColor }]}>{item.label}</Text>
            <View
              style={[
                styles.underline,
                { backgroundColor: isActive ? theme.gold : 'transparent' },
              ]}
            />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    bottom: 0,
    flexDirection: 'row',
    height: 64,
    left: 0,
    position: 'absolute',
    right: 0,
  },
  item: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minHeight: 44,
    paddingTop: 6,
  },
  iconBox: {
    alignItems: 'center',
    borderRadius: 999,
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  iconLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
  },
  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    marginTop: 2,
  },
  underline: {
    borderRadius: 999,
    height: 2,
    marginTop: 4,
    width: 26,
  },
});
