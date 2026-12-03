// Hook cua React quan ly state va tao danh sach su kien da loc.
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomBar } from '../components';
import { events } from '../data/events';
import { getInitials } from '../utils/user';

const categories = ['All', 'Music', 'Technology', 'Workshop'];

export default function HomeScreen({ onNavigate, savedEvents = [], onToggleSaved, onOpenEvent, user, unreadCount = 0 }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleEvents = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return events.filter((event) => {
      const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
      return matchesCategory && event.title.toLowerCase().includes(normalizedSearch);
    });
  }, [search, selectedCategory]);

  const firstName = (user?.name || 'Ash').split(' ')[0];
  const initials = getInitials(user?.name);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.greeting}>Good morning, {firstName}</Text>
            <Text style={styles.heading}>Discover events</Text>
          </View>
          <Pressable onPress={() => onNavigate('profile')} style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </Pressable>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search events..."
            placeholderTextColor="#9297a6"
            style={styles.searchInput}
          />
          <Pressable onPress={() => onNavigate('search')} hitSlop={8}>
            <Text style={styles.filterIcon}>☷</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming events</Text>
          <Pressable onPress={() => { setSelectedCategory('All'); setSearch(''); }}>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryList}>
          {categories.map((category) => (
            <Pressable
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[styles.category, selectedCategory === category && styles.categoryActive]}
            >
              <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextActive]}>{category}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.featuredCard}>
          <View style={styles.featuredCopy}>
            <Text style={styles.featuredEyebrow}>FEATURED EVENT</Text>
            <Text style={styles.featuredTitle}>Make your next memory unforgettable.</Text>
            <Pressable style={styles.primaryButton} onPress={() => setSelectedCategory('Music')}>
              <Text style={styles.primaryButtonText}>Explore now  →</Text>
            </Pressable>
          </View>
          <Text style={styles.featuredArt}>♫</Text>
        </View>

        {visibleEvents.map((event) => {
          const isSaved = savedEvents.includes(event.id);
          return (
            <Pressable key={event.id} onPress={() => onOpenEvent(event)} style={styles.eventCard}>
              <View style={[styles.eventArt, { backgroundColor: event.color }]}><Text style={styles.eventEmoji}>{event.emoji}</Text></View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventDate}>{event.date}  ·  {event.time}</Text>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventPlace}>⌖  {event.place}</Text>
              </View>
              <Pressable onPress={() => onToggleSaved(event.id)} style={styles.saveButton}>
                <Text style={[styles.saveIcon, isSaved && styles.saveIconActive]}>{isSaved ? '♥' : '♡'}</Text>
              </Pressable>
            </Pressable>
          );
        })}
        {visibleEvents.length === 0 && <Text style={styles.emptyText}>No events found.</Text>}
      </ScrollView>

      <BottomBar active="home" onNavigate={onNavigate} unreadCount={unreadCount} />
    </SafeAreaView>
  );
}

// StyleSheet gom style giao dien, giup code JSX de doc hon va tai su dung style.
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { padding: 22, paddingBottom: 24 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  greeting: { color: '#8e92a1', fontSize: 13, marginBottom: 5 },
  heading: { color: '#1c1d2b', fontSize: 28, fontWeight: '800' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#d9e2ff', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#4d5de8', fontWeight: '800' },
  searchBox: { height: 52, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ececf2', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginBottom: 26 },
  searchIcon: { color: '#5965eb', fontSize: 27, marginRight: 9 },
  searchInput: { flex: 1, color: '#202134', fontSize: 14 },
  filterIcon: { color: '#5965eb', fontSize: 22 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: '#1c1d2b', fontSize: 19, fontWeight: '800' },
  seeAll: { color: '#5965eb', fontSize: 13, fontWeight: '700' },
  categoryList: { marginVertical: 17 },
  category: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ececf2', marginRight: 8 },
  categoryActive: { backgroundColor: '#5965eb', borderColor: '#5965eb' },
  categoryText: { color: '#747889', fontSize: 13, fontWeight: '600' },
  categoryTextActive: { color: '#fff' },
  featuredCard: { minHeight: 180, borderRadius: 22, backgroundColor: '#5965eb', overflow: 'hidden', flexDirection: 'row', marginBottom: 27, padding: 21 },
  featuredCopy: { flex: 1, zIndex: 1 },
  featuredEyebrow: { color: '#cbd1ff', fontSize: 10, letterSpacing: 1.2, fontWeight: '800', marginBottom: 12 },
  featuredTitle: { color: '#fff', fontSize: 21, lineHeight: 27, fontWeight: '800', maxWidth: 220 },
  primaryButton: { alignSelf: 'flex-start', backgroundColor: '#fff', borderRadius: 18, paddingVertical: 9, paddingHorizontal: 13, marginTop: 18 },
  primaryButtonText: { color: '#5965eb', fontSize: 12, fontWeight: '800' },
  featuredArt: { color: '#7f8cff', fontSize: 142, position: 'absolute', right: 3, bottom: -25, transform: [{ rotate: '-15deg' }] },
  eventCard: { backgroundColor: '#fff', borderRadius: 18, padding: 10, marginBottom: 13, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#f0f0f5' },
  eventArt: { width: 73, height: 73, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  eventEmoji: { fontSize: 31 },
  eventInfo: { flex: 1, paddingHorizontal: 12 },
  eventDate: { color: '#5965eb', fontSize: 10, fontWeight: '800', marginBottom: 5 },
  eventTitle: { color: '#272838', fontSize: 14, fontWeight: '800', lineHeight: 19 },
  eventPlace: { color: '#9599a8', fontSize: 11, marginTop: 5 },
  saveButton: { padding: 7 },
  saveIcon: { color: '#b4b7c4', fontSize: 26 },
  saveIconActive: { color: '#5965eb' },
  emptyText: { color: '#9297a6', textAlign: 'center', marginTop: 30 },
});
