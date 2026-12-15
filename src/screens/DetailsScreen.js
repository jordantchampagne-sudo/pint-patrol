import { Ionicons } from '@expo/vector-icons';
import { usePreventRemove } from '@react-navigation/native';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Header } from '../components/Header';
import { BackBar } from '../components/BackBar';
import { theme } from '../theme';
import { PrideAccent } from '../components/PrideAccent';
import { FlagRibbon } from '../components/FlagRibbon';
import { FloatingSheet } from '../components/FloatingSheet';
import { countryGreetingLanguages, greetingForCountry, greetingLanguages, nextCountryGreeting } from '../data/greetings';
import { breweryCityLocation, breweriesInCity } from '../data/breweryCity';
import { formatRegionLabel } from '../data/regionLabels';
import { getBreweries } from '../api/breweryApi';

export function DetailsScreen({ route, navigation, theme }) {
  const [linkError, setLinkError] = useState('');
  const [greeting, setGreeting] = useState(() => ({ country: '', code: 'en', ...greetingLanguages.en }));
  const [languageSheetOpen, setLanguageSheetOpen] = useState(false);
  const [cityLoading, setCityLoading] = useState(false);
  const [cityError, setCityError] = useState('');
  const [destination, setDestination] = useState(null);
  const cityRequest = useRef(0);
  const cityRequestInFlight = useRef(false);
  const { width, height, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const compact = width < 600 && height - insets.top - insets.bottom < 850;
  const narrow = width < 360;
  const stackedTitle = width < 300 || fontScale > 1.05;
  const brewery = route.params?.brewery;
  const fromRandom = Boolean(route.params?.fromRandom && brewery);
  const cityLocation = breweryCityLocation(brewery);
  usePreventRemove(fromRandom && !destination, () => {
    loadCityResults();
  });

  useEffect(() => () => {
    cityRequest.current += 1;
  }, []);

  useEffect(() => {
    if (!destination) return;
    if (destination.type === 'search') navigation.goBack();
    else navigation.replace('Results', destination.params);
  }, [destination, navigation]);

  async function loadCityResults() {
    if (cityRequestInFlight.current) return;
    if (!cityLocation) {
      setCityError('This brewery is missing a city, region, or country. City results are unavailable.');
      return;
    }

    const requestId = ++cityRequest.current;
    cityRequestInFlight.current = true;
    setCityError('');
    setCityLoading(true);
    try {
      const { country, region, city } = cityLocation;
      const breweries = await getBreweries({ country, state: region, city });
      if (requestId !== cityRequest.current) return;
      setDestination({
        type: 'results',
        params: {
          breweries: breweriesInCity(breweries, brewery, cityLocation),
          country,
          region,
          city,
          location: `${city}, ${formatRegionLabel(country, region)}, ${country}`,
        },
      });
    } catch (error) {
      if (requestId !== cityRequest.current) return;
      console.warn('Unable to load the random brewery city:', error);
      setCityError('Could not load breweries in this city. Check your connection and try again.');
    } finally {
      if (requestId === cityRequest.current) {
        cityRequestInFlight.current = false;
        setCityLoading(false);
      }
    }
  }

  function returnToSearch() {
    cityRequest.current += 1;
    setDestination({ type: 'search' });
  }

  const availableLanguages = greeting.country ? countryGreetingLanguages[greeting.country] : [];
  const heading = (
    <View style={styles.backHeading} pointerEvents="none">
      <Text accessibilityRole="header" style={[styles.backTitle, compact && styles.compactBackTitle, narrow && styles.narrowBackTitle, { color: theme.brand }]}>Pint Patrol</Text>
      <Text style={[styles.backSubtitle, { color: theme.text }]}>Brewery Details</Text>
    </View>
  );

  if (!brewery) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
        <PrideAccent theme={theme} backgroundColor={theme.background} borderRadius={0} />
        <BackBar onBack={() => navigation.goBack()} theme={theme} showFlags compact={compact} centeredTitle narrow={narrow} stackedTitle={stackedTitle}>{heading}</BackBar>
        <View style={styles.notFound}>
          <Text style={[styles.notFoundText, { color: theme.text }]}>
            Brewery details are unavailable.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const addressLines = [
    brewery.address_1,
    [brewery.city, brewery.state_province].filter(Boolean).join(', '),
    [brewery.postal_code, brewery.country].filter(Boolean).join(' '),
  ].filter(Boolean);

  function translateFromFlag(country) {
    setGreeting((current) => nextCountryGreeting(country, current));
  }

  async function openWebsite() {
    if (!brewery.website_url) return;
    setLinkError('');
    const url = /^https?:\/\//i.test(brewery.website_url)
      ? brewery.website_url
      : `https://${brewery.website_url}`;
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.warn('Unable to open brewery website:', error);
      setLinkError(`Could not open this website. You can visit ${url} in your browser.`);
    }
  }

  async function openPhone() {
    setLinkError('');
    const dial = brewery.phone.trim().replace(/[()\s.-]/g, '');
    if (!/^\+?\d+$/.test(dial)) {
      console.warn('Unable to open brewery phone number:', brewery.phone);
      setLinkError(`Could not open this number. You can dial ${brewery.phone} manually.`);
      return;
    }
    try {
      await Linking.openURL(`tel:${dial}`);
    } catch (error) {
      console.warn('Unable to open brewery phone dialer:', error);
      setLinkError(`Could not open your phone app. You can dial ${brewery.phone} manually.`);
    }
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <PrideAccent theme={theme} backgroundColor={theme.background} borderRadius={0} />
      <BackBar onBack={() => navigation.goBack()} theme={theme} showFlags compact={compact} centeredTitle narrow={narrow} stackedTitle={stackedTitle} onCountryPress={translateFromFlag} selectedCountry={greeting.country}>{heading}</BackBar>
      {(cityLoading || Boolean(cityError)) && (
        <View style={[styles.cityStatus, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          {cityLoading ? (
            <View style={styles.cityLoading}>
              <ActivityIndicator size="small" color={theme.brand} />
              <Text accessibilityLiveRegion="polite" style={{ color: theme.text }}>Loading city breweries...</Text>
            </View>
          ) : (
            <Text accessibilityRole="alert" style={{ color: theme.text }}>{cityError}</Text>
          )}
          {Boolean(cityError) && Boolean(cityLocation) && (
            <Pressable accessibilityRole="button" onPress={loadCityResults} style={styles.cityAction}>
              <Text style={{ color: theme.brand }}>Retry city results</Text>
            </Pressable>
          )}
          <Pressable accessibilityRole="button" onPress={returnToSearch} style={styles.cityAction}>
            <Text style={{ color: theme.brand }}>Back to Search</Text>
          </Pressable>
        </View>
      )}
      <ScrollView contentContainerStyle={[styles.content, compact && styles.compactContent]}>
        <Header
          title="Brewery Details"
          theme={theme}
          showPip
          pipFrame="beer"
          showTitles={false}
          compact={compact}
          speechText={greeting.text}
          speechLanguage={greeting.code}
          speechRomanization={greeting.romanization}
          speechHint="Tap my bubble! I know a few languages."
          onSpeechPress={() => setLanguageSheetOpen(true)}
        />
        <Text style={[styles.name, compact && styles.compactName, narrow && styles.narrowName, { color: theme.brand }]}>{brewery.name}</Text>

        <View style={[styles.detailsCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <PrideAccent theme={theme} backgroundColor={theme.surface} borderRadius={12} />
          <View style={[styles.detailRow, compact && styles.compactDetailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.greenLight }]}>Type</Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              {brewery.brewery_type
                ? brewery.brewery_type.charAt(0).toUpperCase() +
                  brewery.brewery_type.slice(1)
                : 'Unavailable'}
            </Text>
          </View>

          <View style={[styles.detailRow, compact && styles.compactDetailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.greenLight }]}>Address</Text>
            {addressLines.map((line) => (
              <Text key={line} style={[styles.detailValue, { color: theme.text }]}>
                {line}
              </Text>
            ))}
          </View>

          <View style={[styles.detailRow, compact && styles.compactDetailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.greenLight }]}>Phone</Text>
            {brewery.phone ? (
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={`Open phone dialer for ${brewery.phone}`}
                onPress={openPhone}
                style={({ pressed }) => [styles.phoneLink, pressed && styles.pressed]}
              >
                <View style={[styles.phoneUnderline, { borderBottomColor: theme.brand }]}>
                  <Text style={[styles.detailValue, { color: theme.brand }]}>
                    {brewery.phone}
                  </Text>
                </View>
              </Pressable>
            ) : (
              <Text style={[styles.detailValue, { color: theme.text }]}>Unavailable</Text>
            )}
          </View>

          {Boolean(linkError) && (
            <Text accessibilityRole="alert" style={[styles.linkError, { color: theme.danger }]}>
              {linkError}
            </Text>
          )}
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={brewery.website_url ? `Open website for ${brewery.name}` : 'Website unavailable'}
            disabled={!brewery.website_url}
            onPress={openWebsite}
            style={({ pressed }) => [
              styles.websiteButton,
              compact && styles.compactWebsiteButton,
              { backgroundColor: theme.primaryButton },
              !brewery.website_url && (theme.prideColors
                ? { backgroundColor: theme.disabledSurface }
                : styles.disabledButton),
              pressed && brewery.website_url && styles.pressed,
            ]}
          >
            <PrideAccent theme={theme} backgroundColor={!brewery.website_url && theme.prideColors ? theme.disabledSurface : theme.primaryButton} muted={!brewery.website_url} />
            <Text style={styles.websiteText}>
              {brewery.website_url ? 'Website' : 'Website unavailable'}
            </Text>
            <Ionicons
              name="globe-outline"
              size={20}
              color="#FFFFFF"
              accessible={false}
            />
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="link"
          accessibilityLabel="Please don't drink and drive. View local ride resources"
          onPress={() => navigation.navigate('SafeRides', {
            country: brewery.country,
            region: brewery.state_province,
            city: brewery.city,
          })}
          style={({ pressed }) => [styles.rideLink, pressed && styles.pressed]}
        >
          <Text style={[styles.rideReminder, { color: theme.text }]}>Please don&apos;t drink and drive</Text>
          <Text style={[styles.rideLinkText, { color: theme.brand }]}>View local ride resources</Text>
        </Pressable>

        <Text style={[styles.attribution, compact && styles.compactAttribution, { color: theme.raspberryPale }]}>
          Data provided by Open Brewery DB
        </Text>
      </ScrollView>
      <FloatingSheet
        visible={languageSheetOpen}
        title="Pip-Pip's languages"
        theme={theme}
        onClose={() => setLanguageSheetOpen(false)}
        closeLabel="Close language picker"
        footer={
          <Pressable accessibilityRole="button" accessibilityLabel="Done choosing language" onPress={() => setLanguageSheetOpen(false)} style={({ pressed }) => [styles.doneButton, { backgroundColor: theme.primaryButton }, pressed && styles.pressed]}>
            <Text style={styles.websiteText}>Done</Text>
          </Pressable>
        }>
            <ScrollView contentContainerStyle={styles.sheetContent}>
              <Text style={[styles.selectedLanguage, { color: theme.brand }]}>
                {greeting.country ? `${greeting.country} - ${greeting.label}` : 'English (original)'}
              </Text>
              <View style={[styles.greetingPreview, { backgroundColor: theme.factBubbleSurface ?? theme.surfaceAlt }]}>
                <Text accessibilityLiveRegion="polite" accessibilityLanguage={greeting.code} style={[styles.greetingPreviewText, { color: theme.text }]}>{greeting.text}</Text>
                {Boolean(greeting.romanization) && <Text accessibilityLanguage="en" style={[styles.romanization, { color: theme.text }]}>{greeting.romanization}</Text>}
              </View>
              <Text style={[styles.sheetHint, { color: theme.text }]}>Tap a country flag to translate. Tap it again to cycle available languages.</Text>
              <FlagRibbon theme={theme} countryOnly touchTargets onCountryPress={translateFromFlag} selectedCountry={greeting.country} />
              <View style={styles.languageChoices}>
                {availableLanguages.map((code, index) => (
                  <Pressable
                    key={code}
                    accessibilityRole="button"
                    accessibilityLabel={`Use ${greetingLanguages[code].label} greeting`}
                    accessibilityState={{ selected: greeting.code === code }}
                    onPress={() => setGreeting(greetingForCountry(greeting.country, index))}
                    style={({ pressed }) => [
                      styles.languageChoice,
                      { borderColor: theme.brand, backgroundColor: greeting.code === code ? theme.surfaceAlt : theme.surface },
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={{ color: theme.brand }}>{greetingLanguages[code].label}</Text>
                  </Pressable>
                ))}
              </View>
              <Text style={[styles.sheetHint, { color: theme.textMuted }]}>
                {Object.keys(greetingLanguages).length} starter languages. English is always available; this is not complete national or regional language coverage. This translates the mascot greeting, not brewery data or the whole app.
              </Text>
            </ScrollView>
      </FloatingSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cityStatus: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 8 },
  cityLoading: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cityAction: { minHeight: 44, justifyContent: 'center' },
  rideLink: { minHeight: 44, alignSelf: 'center', justifyContent: 'center', marginTop: 8 },
  rideReminder: { fontSize: 14, textAlign: 'center' },
  rideLinkText: { fontSize: 14, fontWeight: '700', textAlign: 'center', textDecorationLine: 'underline', marginTop: 2 },
  safeArea: {
    flex: 1,
    backgroundColor: theme.background,
  },
  content: {
    flexGrow: 1,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 4,
    paddingBottom: 24,
  },
  name: {
    color: theme.brand,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 12,
  },
  backHeading: { width: '100%', alignItems: 'center' },
  backTitle: { fontSize: 24, fontWeight: '800', textAlign: 'center' },
  compactBackTitle: { fontSize: 20 },
  narrowBackTitle: { fontSize: 17 },
  backSubtitle: { fontSize: 13, fontWeight: '700', marginTop: 2, textAlign: 'center' },
  compactContent: { paddingBottom: 8 },
  compactName: { fontSize: 18, marginTop: 8, marginBottom: 6 },
  narrowName: { fontSize: 16 },
  compactDetailRow: { paddingVertical: 6 },
  compactWebsiteButton: { height: 44, marginTop: 8 },
  compactAttribution: { marginTop: 8 },
  sheetContent: { paddingBottom: 8 },
  selectedLanguage: { fontSize: 14, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  greetingPreview: { padding: 12, borderRadius: 10 },
  greetingPreviewText: { fontSize: 16, lineHeight: 23, textAlign: 'center' },
  romanization: { fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 6 },
  sheetHint: { fontSize: 12, lineHeight: 18, marginVertical: 10, textAlign: 'center' },
  languageChoices: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6, marginTop: 10 },
  languageChoice: { minHeight: 44, borderWidth: 1, borderRadius: 8, paddingHorizontal: 10, justifyContent: 'center' },
  doneButton: { minHeight: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  detailsCard: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    backgroundColor: theme.surface,
    padding: 14,
  },
  detailRow: {
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    paddingVertical: 12,
  },
  detailLabel: {
    color: theme.greenLight,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  detailValue: {
    color: theme.text,
    fontSize: 16,
    lineHeight: 23,
  },
  phoneLink: { minHeight: 44, alignSelf: 'flex-start', justifyContent: 'center' },
  phoneUnderline: { borderBottomWidth: 1, paddingBottom: 1 },
  linkError: { fontSize: 14, lineHeight: 20, marginTop: 12 },
  websiteButton: {
    height: 52,
    borderRadius: 8,
    backgroundColor: theme.green,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  disabledButton: {
    opacity: 0.65,
  },
  pressed: {
    opacity: 0.82,
  },
  websiteText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  attribution: {
    textAlign: 'center',
    color: theme.textMuted,
    fontSize: 11,
    fontStyle: 'italic',
    marginTop: 18,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundText: {
    color: theme.text,
  },
});
