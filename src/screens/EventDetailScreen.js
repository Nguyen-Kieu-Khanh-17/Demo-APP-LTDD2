// EventDetailScreen hien thi thong tin chi tiet va thao tac dat ve.
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EventDetailScreen({ event, isSaved, onToggleSaved, onBook, onBack }) {
  if (!event) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Pressable onPress={onBack}><Text style={styles.back}>←  Back</Text></Pressable>
          <Text style={styles.missing}>Event not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Pressable onPress={onBack}><Text style={styles.back}>←  Back</Text></Pressable>
        <View style={[styles.hero, { backgroundColor: event.color }]}><Text style={styles.heroEmoji}>{event.emoji}</Text></View>
        <Text style={styles.category}>{event.category}</Text>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.meta}>◷  {event.date} at {event.time}</Text>
        <Text style={styles.meta}>⌖  {event.place}</Text>
        <Text style={styles.description}>{event.description}</Text>
        <View style={styles.actions}>
          <Pressable onPress={() => onToggleSaved(event.id)} style={styles.saveButton}>
            <Text style={styles.saveText}>{isSaved ? '♥  Saved' : '♡  Save event'}</Text>
          </Pressable>
          <Pressable onPress={onBook} style={styles.ticketButton}>
            <Text style={styles.ticketText}>Get tickets</Text>
          </Pressable>
        </View>
        <Text style={styles.infoTitle}>About this event</Text>
        <Text style={styles.body}>
          Join the EventHub community for a carefully curated experience. Your ticket includes access to the event venue and all scheduled activities.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fbfbfd' },
  container: { padding: 22, paddingBottom: 32 },
  back: { color: '#5965eb', fontWeight: '700', marginBottom: 18 },
  missing: { color: '#858998', fontSize: 15, marginTop: 20 },
  hero: { height: 190, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  heroEmoji: { fontSize: 80 },
  category: { color: '#5965eb', fontSize: 11, fontWeight: '800', marginTop: 24 },
  title: { color: '#1c1d2b', fontSize: 28, lineHeight: 34, fontWeight: '800', marginTop: 8 },
  meta: { color: '#858998', fontSize: 13, marginTop: 12 },
  description: { color: '#55586a', fontSize: 15, lineHeight: 23, marginTop: 24 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 25 },
  saveButton: { flex: 1, height: 50, borderRadius: 13, borderWidth: 1, borderColor: '#5965eb', alignItems: 'center', justifyContent: 'center' },
  saveText: { color: '#5965eb', fontWeight: '800' },
  ticketButton: { flex: 1, height: 50, borderRadius: 13, backgroundColor: '#5965eb', alignItems: 'center', justifyContent: 'center' },
  ticketText: { color: '#fff', fontWeight: '800' },
  infoTitle: { color: '#272838', fontSize: 18, fontWeight: '800', marginTop: 32 },
  body: { color: '#858998', lineHeight: 21, marginTop: 9 },
});
