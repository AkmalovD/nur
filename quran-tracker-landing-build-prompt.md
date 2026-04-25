# Quran Memorizer Tracker — Landing Page Build Prompt
**Stack:** React Native + Expo · TypeScript · No backend required

---

## Goal

Build the **home/landing screen** of a Quran Memorization Tracker mobile app.
This is the first screen the user sees after opening the app.
Use **mock/hardcoded data** — no API, no auth, no navigation required.

---

## Tech Stack

```
- React Native (Expo SDK 51+)
- TypeScript (strict mode)
- expo-linear-gradient
- react-native-svg (for circular progress ring)
- @expo-google-fonts/playfair-display
- @expo-google-fonts/inter
- @expo-google-fonts/amiri
- No external UI libraries (build everything from scratch)
```

---

## File Structure

```
app/
  index.tsx               ← Landing screen (main file)
constants/
  theme.ts                ← Colors, fonts, spacing
components/
  CircularProgress.tsx
  StatCard.tsx
  GoalCard.tsx
  SurahChip.tsx
  BottomNav.tsx
```

---

## Theme — `constants/theme.ts`

```ts
export const lightTheme = {
  bg: '#FAFAF7',
  bgDeep: '#FFFFFF',
  surface: '#FFF9EE',
  border: '#EDD98A',
  gold: '#C9A84C',
  goldBright: '#E8C96A',
  text: '#1A1A1A',
  textMuted: '#6B6B6B',
  progressTrack: '#F0E6C8',
};

export const darkTheme = {
  bg: '#0A0A0A',
  bgDeep: '#111111',
  surface: '#1A1A14',
  border: '#3D3200',
  gold: '#C9A84C',
  goldBright: '#FFD700',
  text: '#F5F5F5',
  textMuted: '#A0A0A0',
  progressTrack: '#2A2200',
};

export const spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32,
};

export const radius = {
  sm: 8, md: 12, lg: 20, full: 999,
};
```

---

## Mock Data

```ts
const mockData = {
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
    { id: 4, arabic: 'النساء', transliteration: "An-Nisa", status: 'not-started' },
    { id: 5, arabic: 'المائدة', transliteration: 'Al-Maidah', status: 'not-started' },
  ],
};
```

---

## Screen Layout (top → bottom)

```
┌─────────────────────────────────┐
│  StatusBar (translucent)        │
│─────────────────────────────────│
│  [Header]                       │
│   بِسْمِ اللَّهِ  (gold, center) │
│   Peace be upon you, Ahmad      │
│   Wednesday, 22 Shawwal 1446    │
│─────────────────────────────────│
│  [Circular Progress Ring]       │
│         ⭕ 34%                   │
│    of Quran memorized           │
│─────────────────────────────────│
│  [Stats Row]  3 equal cards     │
│  🔥 12     📖 847    ✦ 3        │
│  Streak   Ayahs   Juz           │
│─────────────────────────────────│
│  [Today's Goal Card]            │
│  Today's Goal                   │
│  5 of 8 ayahs reviewed          │
│  ████████░░  (progress bar)     │
│  [ Start Review Session → ]     │
│─────────────────────────────────│
│  Recent Surahs                  │
│  → horizontal scroll chips      │
│─────────────────────────────────│
│  [Bottom Nav Bar]               │
│  Home  Surahs  Review  Progress │
└─────────────────────────────────┘
```

---

## Component Specs

### `CircularProgress.tsx`

```ts
interface CircularProgressProps {
  percent: number;       // 0–100
  size: number;          // diameter in px, use 200
  strokeWidth: number;   // use 10
  color: string;         // gold
  bgColor: string;       // track color
}
```

- Use `react-native-svg` with `Circle` and `strokeDasharray` / `strokeDashoffset`
- Animate from 0 to `percent` using `Animated.Value` on mount (1200ms, ease-in-out)
- Center children (percent text + label) using absolute positioning inside a `View`
- In dark mode add a subtle glow using a second blurred `Circle` behind with opacity 0.3

---

### `StatCard.tsx`

```ts
interface StatCardProps {
  icon: string;
  value: string;
  label: string;
  theme: typeof lightTheme;
}
```

- `flex: 1` width, `marginHorizontal: 4`
- Background: `theme.surface`
- Border: `1px solid theme.border`
- Border radius: `12px`, padding: `12px`
- Value text: `PlayfairDisplay_700Bold`, 22px, `theme.gold`
- Label text: `Inter_400Regular`, 11px, `theme.textMuted`

---

### `GoalCard.tsx`

```ts
interface GoalCardProps {
  done: number;
  total: number;
  theme: typeof lightTheme;
  onPress: () => void;
}
```

- Full width card, radius `12px`, padding `16px`
- Title "Today's Goal" — `Inter_600SemiBold`, 14px
- Subtitle — `Inter_400Regular`, 13px, muted
- Progress bar:
  - Container height `6px`, radius `999px`, bg `theme.progressTrack`
  - Fill: `LinearGradient` from `expo-linear-gradient` → `['#C9A84C', '#FFD700']`, horizontal
  - Width: `(done / total) * 100 + '%'`
- CTA Button:
  - `LinearGradient` wrapper, colors `['#C9A84C', '#FFD700']`, radius `8px`
  - Label: "Start Review Session →", `Inter_600SemiBold`, 15px, white
  - `marginTop: 12`, `TouchableOpacity` with `activeOpacity={0.85}`

---

### `SurahChip.tsx`

```ts
interface SurahChipProps {
  arabic: string;
  transliteration: string;
  status: 'memorized' | 'in-progress' | 'not-started';
  theme: typeof lightTheme;
}
```

- Pill shape: `borderRadius: 999`, `paddingHorizontal: 12`, `paddingVertical: 8`
- Background: `theme.surface`, border: `theme.border`
- Status dot (6px circle) colors:
  - `memorized` → `#4CAF50`
  - `in-progress` → `theme.gold`
  - `not-started` → `theme.textMuted`
- Arabic text: `Amiri_400Regular`, 15px, `writingDirection: 'rtl'`, `textAlign: 'right'`
- Transliteration: `Inter_400Regular`, 11px, muted
- `marginRight: 8`

---

### `BottomNav.tsx`

```ts
const navItems = [
  { icon: '🏠', label: 'Home',     active: true  },
  { icon: '📖', label: 'Surahs',   active: false },
  { icon: '🔁', label: 'Review',   active: false },
  { icon: '📊', label: 'Progress', active: false },
];
```

- Fixed bottom, `height: 64px`, border top `1px solid theme.border`
- Background: `theme.bgDeep`
- Each tab: `flex: 1`, center-aligned icon + label
- Active tab: gold color + `2px` gold underline
- Inactive: `theme.textMuted`

---

## Main Screen — `app/index.tsx`

```ts
export default function LandingScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <StatusBar translucent backgroundColor="transparent" />
      <ScrollView
        contentContainerStyle={{ paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Header — bismillah + greeting + date */}
        {/* 2. CircularProgress — centered, animated */}
        {/* 3. Stats Row — flex row of 3 StatCards */}
        {/* 4. GoalCard — full width */}
        {/* 5. Recent Surahs — horizontal ScrollView of SurahChips */}
      </ScrollView>
      {/* 6. BottomNav — position absolute, bottom 0 */}
    </SafeAreaView>
  );
}
```

---

## Styling Rules

- Use `StyleSheet.create()` for all styles — no inline style objects
- No hardcoded color strings — always use `theme.*`
- `useColorScheme()` drives light/dark automatically
- All `Text` must have explicit `fontFamily`
- Arabic text must have `writingDirection: 'rtl'` and `textAlign: 'right'`
- Spacing only from `spacing.*` constants

---

## Do NOT include

- Authentication or onboarding screens
- Navigation stack / Expo Router setup beyond `index.tsx`
- API calls or async data fetching
- External UI libraries (no NativeBase, Tamagui, RN Paper, etc.)
- Splash screen configuration
