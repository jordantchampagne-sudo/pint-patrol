import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackBar } from '../components/BackBar';
import { PrideAccent } from '../components/PrideAccent';
import { safeRidesForBrewery } from '../data/safeRides';

export function SafeRidesScreen({ route, navigation, theme }) {
  const { country = '', region = '', city = '' } = route.params || {};
  const [linkError, setLinkError] = useState('');
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const compact = width < 600 && height - insets.top - insets.bottom < 850;
  const services = safeRidesForBrewery({ country, state_province: region, city });
  const location = [city, region, country].filter((value) => typeof value === 'string' && value.trim()).join(', ');

  async function openRide(service) {
    setLinkError('');
    try {
      await Linking.openURL(service.url);
    } catch (error) {
      console.warn('Unable to open safe ride service:', service.name, error);
      setLinkError(`Could not open ${service.name}. Visit ${service.url} in your browser.`);
    }
  }

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <PrideAccent theme={theme} backgroundColor={theme.background} borderRadius={0} />
      <BackBar onBack={() => navigation.goBack()} theme={theme} showFlags compact={compact} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heading}>
          <Ionicons name="car-outline" size={22} color={theme.brand} accessible={false} />
          <Text accessibilityRole="header" style={[styles.title, { color: theme.brand }]}>Get home safely</Text>
        </View>
        <Text style={[styles.text, { color: theme.text }]}>
          If you have been drinking or are impaired, do not drive. Choose a sober driver, taxi, rideshare, public transport, or someone you trust.
        </Text>
        <Text style={[styles.note, { color: theme.textMuted }]}>
          {location ? `Using the brewery location: ${location}.` : 'The brewery location is unavailable.'}
        </Text>
        {services.length > 0 ? (
          <>
            <Text style={[styles.note, { color: theme.textMuted }]}>Local options for {city}; check availability, fares, and accessibility with the provider.</Text>
            {services.map((service) => (
              <View key={service.url} style={styles.service}>
                <Pressable accessibilityRole="link" accessibilityLabel={`Open ${service.name} website`} onPress={() => openRide(service)} style={styles.link}>
                  <Text style={[styles.linkText, { color: theme.brand }]}>{service.name}</Text>
                  <Ionicons name="open-outline" size={16} color={theme.brand} accessible={false} />
                </Pressable>
                <Text style={[styles.note, { color: theme.textMuted }]}>{service.description}</Text>
              </View>
            ))}
            <Text style={[styles.note, { color: theme.textMuted }]}>Independent services, not endorsements. Links open external websites.</Text>
          </>
        ) : (
          <Text style={[styles.note, { color: theme.textMuted }]}>No verified local ride links are listed for this brewery yet. Ask the venue about local options.</Text>
        )}
        {Boolean(linkError) && <Text accessibilityRole="alert" style={[styles.error, { color: theme.danger }]}>{linkError}</Text>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 22 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  title: { fontSize: 24, fontWeight: '800', flexShrink: 1 },
  text: { fontSize: 14, lineHeight: 20 },
  note: { fontSize: 14, lineHeight: 20, marginTop: 10 },
  service: { marginTop: 4 },
  link: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 5 },
  linkText: { fontSize: 16, fontWeight: '700', textDecorationLine: 'underline', flexShrink: 1 },
  error: { fontSize: 14, lineHeight: 20, marginTop: 12 },
});
