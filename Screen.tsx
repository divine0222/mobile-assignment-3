import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PlatformCard } from './PlatformCard';
import { theme } from './theme';

export default function Task3Screen({ onBack }: { onBack: () => void }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top + theme.space.md }]}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <MaterialCommunityIcons name="chevron-left" size={22} color={theme.colors.textSoft} />
        </Pressable>

        <View style={styles.headerCopy}>
          <Text style={styles.kicker}>Task 3 · Platform styling</Text>
          <Text style={styles.title}>Shadow vs elevation</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <PlatformCard />

        <View style={styles.note}>
          <Text style={styles.noteLine}>
            <Text style={styles.mono}>iOS</Text> — shadowColor, shadowOffset 0/8, shadowOpacity .18,
            shadowRadius 16
          </Text>
          <Text style={styles.noteLine}>
            <Text style={styles.mono}>Android</Text> — elevation 8
          </Text>
          <Text style={styles.noteLine}>Running on {Platform.OS}.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.backgroundAlt,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space.lg,
    paddingHorizontal: theme.space['3xl'],
    paddingBottom: theme.space.xl,
  },
  back: {
    width: theme.size.control,
    height: theme.size.control,
    borderRadius: theme.size.control / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surfaceRaised,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderStrong,
  },
  pressed: {
    opacity: 0.65,
  },
  headerCopy: {
    flex: 1,
    gap: theme.radius.xs,
  },
  kicker: {
    ...theme.type.kicker,
    color: theme.colors.secondary,
  },
  title: {
    ...theme.type.title,
    color: theme.colors.text,
  },
  content: {
    paddingHorizontal: theme.space['4xl'],
    paddingBottom: theme.space['6xl'],
    gap: theme.radius['3xl'],
  },
  note: {
    gap: theme.space.sm,
  },
  noteLine: {
    ...theme.type.note,
    color: theme.colors.textMuted,
  },
  mono: {
    ...theme.type.caption,
    color: theme.colors.textSoft,
    fontFamily: theme.font.mono,
  },
});
