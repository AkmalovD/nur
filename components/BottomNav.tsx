import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { LandingTheme } from '@/constants/theme';

interface NavItem {
  icon: string;
  label: string;
  active: boolean;
}

const navItems: NavItem[] = [
  { icon: '🏠', label: 'Home', active: true },
  { icon: '📖', label: 'Surahs', active: false },
  { icon: '🔁', label: 'Review', active: false },
  { icon: '📊', label: 'Progress', active: false },
];

interface BottomNavProps {
  theme: LandingTheme;
}

export function BottomNav({ theme }: BottomNavProps) {
  return (
    <View style={[styles.container, { backgroundColor: theme.bgDeep, borderTopColor: theme.border }]}>
      {navItems.map((item) => {
        const tintColor = item.active ? theme.gold : theme.textMuted;

        return (
          <Pressable
            key={item.label}
            accessibilityRole="button"
            style={styles.item}
            onPress={() => undefined}>
            <Text style={[styles.icon, { color: tintColor }]}>{item.icon}</Text>
            <Text style={[styles.label, { color: tintColor }]}>{item.label}</Text>
            <View
              style={[
                styles.underline,
                {
                  backgroundColor: item.active ? theme.gold : 'transparent',
                },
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
  icon: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    marginTop: 2,
  },
  underline: {
    borderRadius: 999,
    height: 2,
    marginTop: 6,
    width: 26,
  },
});
