import { useState } from 'react';
import {
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import LazyImage from './LazyImage';
import NetworkStatus from './NetworkStatus';

const GALAXY_URI = 'https://images-assets.nasa.gov/image/PIA04921/PIA04921~medium.jpg';

export default function ScreenLayout({ title, children, onSearch }) {
  const [query, setQuery] = useState('');

  function updateQuery(text) {
    setQuery(text);
    onSearch?.(text);
  }

  function submitSearch() {
    Keyboard.dismiss();
    onSearch?.(query);
  }

  return (
    <View style={styles.screen}>
      <NetworkStatus />
      <View style={styles.banner}>
        <LazyImage
          style={styles.hero}
          resizeMode="cover"
          source={{ uri: GALAXY_URI }}
          accessibilityLabel="The Sombrero Galaxy"
        />
        <View style={styles.bannerBody}>
          <Text style={styles.brand}>STAR WARS</Text>
          <Text style={styles.bannerTitle}>{title}</Text>
          <View style={styles.searchRow}>
            <TextInput
              value={query}
              onChangeText={updateQuery}
              onSubmitEditing={submitSearch}
              placeholder={`Search ${title.toLowerCase()}`}
              placeholderTextColor="#8B95A7"
              returnKeyType="search"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
              accessibilityLabel={`Search ${title}`}
            />
            <Pressable
              onPress={submitSearch}
              style={({ pressed }) => [styles.searchButton, pressed && styles.searchButtonPressed]}
              accessibilityRole="button"
              accessibilityLabel="Submit search"
            >
              <Text style={styles.searchButtonText}>Search</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0B0E14',
  },
  banner: {
    backgroundColor: '#12171F',
    borderBottomWidth: 1,
    borderBottomColor: '#2A3340',
  },
  hero: {
    width: '100%',
    height: 168,
    backgroundColor: '#0B0E14',
    overflow: 'hidden',
  },
  bannerBody: {
    paddingTop: 16,
    paddingBottom: 16,
    paddingHorizontal: 24,
  },
  brand: {
    color: '#FFE81F',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 3,
  },
  bannerTitle: {
    marginTop: 6,
    color: '#F5F7FA',
    fontSize: 28,
    fontWeight: '700',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  input: {
    flex: 1,
    height: 44,
    marginRight: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2A3340',
    backgroundColor: '#0B0E14',
    color: '#F5F7FA',
    fontSize: 16,
  },
  searchButton: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#FFE81F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonPressed: {
    opacity: 0.5,
  },
  searchButtonText: {
    color: '#0B0E14',
    fontSize: 15,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
});
