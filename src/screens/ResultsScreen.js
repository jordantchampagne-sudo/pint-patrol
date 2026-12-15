import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BreweryCard } from '../components/BreweryCard';
import { BackBar } from '../components/BackBar';
import { Header } from '../components/Header';
import { BrewingGuide } from '../components/BrewingGuide';
import { NavigationControls } from '../components/NavigationControls';
import { PrideAccent } from '../components/PrideAccent';
import { theme } from '../theme';

const measurementBrewery = { name: 'M\nM', address_1: 'M\nM', brewery_type: 'Brewery' };
const ignoreDetails = () => {};

export function ResultsScreen({ route, navigation, theme }) {
  const { breweries = [], location = '', country = '', region = '', city = '' } = route.params || {};
  const [index, setIndex] = useState(0);
  const [brewingOpen, setBrewingOpen] = useState(false);
  const [brewingSession, setBrewingSession] = useState(0);
  const [brewingClosing, setBrewingClosing] = useState(false);
  const backgroundBlocked = brewingOpen || brewingClosing;
  const [cardLayout, setCardLayout] = useState({ key: '', height: 0 });
  const listRef = useRef(null);
  const { width, height, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const compact = width < 600;
  const compactBack = compact && height - insets.top - insets.bottom < 850;
  const cardWidth = Math.min(width - 44, 476);
  const layoutKey = `${cardWidth}:${fontScale}:${compact}`;
  const cardHeight = cardLayout.key === layoutKey ? cardLayout.height : 0;
  function openBrewingGuide() {
    setBrewingSession((current) => current + 1);
    setBrewingOpen(true);
  }

  function closeBrewingGuide() {
    // Android's native dialog blocks input through dismissal; onDismiss is iOS/web-only.
    setBrewingClosing(Platform.OS !== 'android');
    setBrewingOpen(false);
  }

  function scrollTo(nextIndex) {
    if (breweries.length === 0) return;
    const boundedIndex = Math.max(0, Math.min(nextIndex, breweries.length - 1));
    setIndex(boundedIndex);
    listRef.current?.scrollToIndex({ index: boundedIndex, animated: true });
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <PrideAccent theme={theme} backgroundColor={theme.background} borderRadius={0} />
      <View style={styles.background} pointerEvents={backgroundBlocked ? 'none' : 'auto'}
        accessibilityElementsHidden={backgroundBlocked} importantForAccessibility={backgroundBlocked ? 'no-hide-descendants' : 'auto'} aria-hidden={backgroundBlocked}>
      <BackBar onBack={() => navigation.goBack()} theme={theme} showFlags compact={compactBack} centeredTitle={compact} narrow={width < 360} stackedTitle={width < 300 || fontScale > 1.05}>
        {compact && <View style={styles.backHeading} pointerEvents="none">
          <Text style={[styles.backTitle, width < 360 && styles.narrowBackTitle, { color: theme.brand }]}>Pint Patrol</Text>
          <Text style={[styles.backSubtitle, { color: theme.text }]}>Brewery Results</Text>
        </View>}
      </BackBar>
      <ScrollView style={styles.scrollView} contentContainerStyle={[styles.content, compact && styles.compactContent]}>
        {!compact && <View style={styles.resultsHeading}>
          <Text style={[styles.resultsBrand, { color: theme.brand }]}>Pint Patrol</Text>
          <Text accessibilityRole="header" style={[styles.resultsSubtitle, { color: theme.text }]}>Brewery Results</Text>
        </View>}
        <Text style={[styles.location, { color: theme.greenLight }]}>
          {location || 'Brewery search results'}
        </Text>

        {breweries.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={44} color={theme.greenLight} />
            <Text style={[styles.emptyTitle, { color: theme.brand }]}>No breweries found</Text>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>
              Try a nearby city or another region from the search screen.
            </Text>
          </View>
        ) : (
          <>
            <View
              key={`measurement:${layoutKey}`}
              pointerEvents="none"
              accessible={false}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              aria-hidden
              style={[styles.cardMeasurement, { width: cardWidth }]}
              onLayout={({ nativeEvent }) => {
                const height = Math.ceil(nativeEvent.layout.height);
                setCardLayout((current) => current.key === layoutKey && current.height === height ? current : { key: layoutKey, height });
              }}
            >
              <BreweryCard brewery={measurementBrewery} theme={theme} compact={compact} onViewDetails={ignoreDetails} />
            </View>
            <FlatList
              key={`list:${layoutKey}`}
              style={[styles.breweryList, { height: cardHeight, opacity: cardHeight ? 1 : 0 }]}
              ref={listRef}
              data={breweries}
              horizontal
              pagingEnabled
              initialScrollIndex={index}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              snapToAlignment="center"
              decelerationRate="fast"
              snapToInterval={cardWidth}
              getItemLayout={(_, itemIndex) => ({
                length: cardWidth,
                offset: cardWidth * itemIndex,
                index: itemIndex,
              })}
              onMomentumScrollEnd={(event) => {
                const nextIndex = Math.round(event.nativeEvent.contentOffset.x / cardWidth);
                setIndex(Math.max(0, Math.min(nextIndex, breweries.length - 1)));
              }}
              renderItem={({ item }) => (
                <View style={{ width: cardWidth }}>
                  <BreweryCard
                    brewery={item}
                    theme={theme}
                    compact={compact}
                    height={cardHeight}
                    onViewDetails={(brewery) =>
                      navigation.navigate('Details', { brewery })
                    }
                  />
                </View>
              )}
            />
            <NavigationControls
              index={index}
              count={breweries.length}
              onPrevious={() => scrollTo(index - 1)}
              onNext={() => scrollTo(index + 1)}
              theme={theme}
              compact={compact}
            />
          </>
        )}

        <View style={styles.pipGuide}>
          <Header title="Brewery Results" theme={theme} showPip compact={compact} showTitles={false} onPipPress={openBrewingGuide} onSpeechPress={openBrewingGuide}
            speechText="I was born in a brewery! Tap me to behold Brewing Basics and Beyond!"
            speechActionHint="Opens ten brewing steps followed by industry facts and historical quotes." />
        </View>
      </ScrollView>
      <View>
        <Pressable accessibilityRole="link" accessibilityLabel="Community and accessibility resources" disabled={backgroundBlocked}
          onPress={() => navigation.navigate('CommunityResources', { country, region, city })}
          style={({ pressed }) => [styles.supportLink, pressed && styles.pressed]}>
          <View style={[styles.supportUnderline, { borderBottomColor: theme.brand }]}>
            <Text style={[styles.supportLinkText, { color: theme.brand }]}>Community &amp; accessibility resources</Text>
          </View>
        </Pressable>
      <Pressable
        disabled={backgroundBlocked}
        accessibilityRole="link"
        accessibilityLabel="Concerned about alcohol use? View available resources"
        onPress={() => navigation.navigate('AlcoholSupport', { country })}
        style={({ pressed }) => [styles.supportLink, pressed && styles.pressed]}
      >
        <View style={[styles.supportUnderline, { borderBottomColor: theme.text }]}>
          <Text style={[styles.supportLinkText, { color: theme.text }]}>
            Concerned about alcohol use? View available resources
          </Text>
        </View>
      </Pressable>
      </View>
      </View>
      <BrewingGuide key={brewingSession} theme={theme} visible={brewingOpen} onClose={closeBrewingGuide} onDismiss={() => setBrewingClosing(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backHeading: { alignItems: 'center' },
  backTitle: { fontSize: 20, lineHeight: 26, fontWeight: '800' },
  narrowBackTitle: { fontSize: 18 },
  backSubtitle: { fontSize: 12, lineHeight: 16, fontWeight: '600' },
  compactContent: { paddingTop: 6, paddingBottom: 4 },
  resultsHeading: { alignItems: 'center', marginBottom: 14 },
  resultsBrand: { fontSize: 24, fontWeight: '800', textAlign: 'center' },
  resultsSubtitle: { fontSize: 13, fontWeight: '700', marginTop: 2 },
  background: { flex: 1 },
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
    paddingTop: 12,
  },
  scrollView: { flex: 1 },
  breweryList: { flexGrow: 0, flexShrink: 0 },
  pipGuide: { marginTop: 10 },
  cardMeasurement: { position: 'absolute', top: 0, left: 0, opacity: 0 },
  location: {
    textAlign: 'center',
    color: theme.greenLight,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  supportLink: { width: '100%', maxWidth: 520, alignSelf: 'center', minHeight: 44, paddingHorizontal: 22, paddingVertical: 8, justifyContent: 'center', alignItems: 'center' },
  supportUnderline: { maxWidth: '100%', borderBottomWidth: 1, paddingBottom: 1 },
  supportLinkText: { fontSize: 12, lineHeight: 16, fontWeight: '600', textAlign: 'center' },
  pressed: { opacity: 0.8 },
  emptyState: {
    flex: 1,
    minHeight: 280,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyTitle: {
    color: theme.brand,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 12,
  },
  emptyText: {
    color: theme.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },
});
