import { Pressable, StyleSheet, Text, View } from 'react-native';

const TABS = [
  ['home', '⌂', 'Home'],
  ['search', '⌕', 'Search'],
  ['notifications', '♧', 'Alerts'],
  ['calendar', '▣', 'Calendar'],
  ['saved', '♡', 'Saved'],
  ['profile', '☻', 'Profile'],
];

/**
 * Shared 6-tab bottom navigation bar used across all main EventHub screens.
 */
export default function BottomBar({ active, onNavigate, unreadCount = 0 }) {
  return (
    <View style={styles.bottomBar}>
      {TABS.map(([key, icon, label]) => {
        const isActive = active === key;
        return (
          <Pressable
            key={key}
            accessibilityRole="button"
            onPress={() => onNavigate(key)}
            style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}
          >
            <View style={styles.iconWrap}>
              <Text style={[styles.navIcon, isActive && styles.navActive]}>{icon}</Text>
              {key === 'notifications' && unreadCount > 0 && <View style={styles.badge} />}
            </View>
            <Text style={[styles.navLabel, isActive && styles.navActive]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomBar: {
    height: 72,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#eeeef4',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  pressed: { opacity: 0.65 },
  iconWrap: { position: 'relative' },
  navIcon: { color: '#a3a6b2', fontSize: 16, lineHeight: 20, textAlign: 'center' },
  navLabel: { color: '#a3a6b2', fontSize: 10, lineHeight: 14, textAlign: 'center', marginTop: 2 },
  navActive: { color: '#5965eb', fontWeight: '800' },
  badge: {
    position: 'absolute',
    top: 0,
    right: -5,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#e25565',
  },
});
