import { Ionicons } from '@expo/vector-icons';
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { getBreweries, getMeta, getRandomBrewery } from '../api/breweryApi';
import { Header } from '../components/Header';
import { PintFacts } from '../components/PintFacts';
import { RainbowMoon } from '../components/RainbowMoon';
import { PrideAccent } from '../components/PrideAccent';
import { SelectionField } from '../components/SelectionField';
import { useApiData } from '../hooks/useApiData';
import { formatRegionLabel, getRegionFlagKey, getRegionInitials, getRegionShortLabel } from '../data/regionLabels';
import { regionFlagImages } from '../data/regionFlags';
import { theme as defaultTheme } from '../theme';

const initialFilters = {
  country: '',
  state: '',
  city: '',
  countries: [],
  states: [],
  cities: [],
};

function filterReducer(state, action) {
  switch (action.type) {
    case 'COUNTRIES':
      return { ...state, countries: action.value };
    case 'COUNTRY':
      return {
        ...state,
        country: action.value,
        state: '',
        city: '',
        states: action.states || [],
        cities: [],
      };
    case 'STATES':
      return { ...state, states: action.value };
    case 'STATE':
      return { ...state, state: action.value, city: '', cities: action.cities || [] };
    case 'CITIES':
      return { ...state, cities: action.value };
    case 'CITY':
      return { ...state, city: action.value };
    default:
      return state;
  }
}

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

export function SearchScreen({
  navigation,
  theme,
  themeMode,
  onThemeModeChange,
}) {
  const [filters, dispatch] = useReducer(filterReducer, initialFilters);
  const [locationLoading, setLocationLoading] = useState('');
  const [actionError, setActionError] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [randomLoading, setRandomLoading] = useState(false);
  const locationRequestId = useRef(0);
  const { width, height, fontScale } = useWindowDimensions();
  const desktopWeb = Platform.OS === 'web' && width >= 600;
  const compactThemeOptions = width < 360;
  const wrapThemeOptions = width < 300 || fontScale > 1.2;
  const insets = useSafeAreaInsets();
  const compact = height - insets.top - insets.bottom < 850;
  const searchDisabled = !filters.country || !filters.state || !filters.city
    || searchLoading || Boolean(locationLoading);
  const getRegionLabel = useCallback(
    (region) => formatRegionLabel(filters.country, region),
    [filters.country],
  );
  const getRegionImage = (region) => regionFlagImages[getRegionFlagKey(filters.country, region)];
  const getRegionBadge = (region) => getRegionInitials(filters.country, region);
  const getShortRegionLabel = (region) => getRegionShortLabel(filters.country, region);

  const {
    execute: executeMetaRequest,
    data: metaData,
    loading: metaLoading,
    error: metaError,
  } = useApiData(getMeta);

  useEffect(() => {
    executeMetaRequest().catch(() => {});
  }, [executeMetaRequest]);

  useEffect(() => {
    if (metaData && filters.countries.length === 0) {
      dispatch({
        type: 'COUNTRIES',
        value: Object.keys(metaData.by_country || {}),
      });
    }
  }, [metaData, filters.countries.length]);

  async function handleCountrySelect(country) {
    const requestId = ++locationRequestId.current;
    setActionError('');
    dispatch({ type: 'COUNTRY', value: country, states: [] });
    if (!country) {
      setLocationLoading('');
      return;
    }
    setLocationLoading('state');

    try {
      const breweries = await getBreweries({ country });
      if (requestId !== locationRequestId.current) return;
      const states = uniqueSorted(
        breweries
          .filter((brewery) => brewery.brewery_type !== 'closed')
          .map((brewery) => brewery.state_province)
      );
      dispatch({ type: 'COUNTRY', value: country, states });
    } catch (_error) {
      if (requestId === locationRequestId.current) {
        setActionError('Could not load regions for that country.');
      }
    } finally {
      if (requestId === locationRequestId.current) setLocationLoading('');
    }
  }

  async function handleStateSelect(state) {
    const requestId = ++locationRequestId.current;
    setActionError('');
    dispatch({ type: 'STATE', value: state, cities: [] });
    if (!state) {
      setLocationLoading('');
      return;
    }
    setLocationLoading('city');

    try {
      const breweries = await getBreweries({
        country: filters.country,
        state,
      });
      if (requestId !== locationRequestId.current) return;
      const cities = uniqueSorted(
        breweries
          .filter((brewery) => brewery.brewery_type !== 'closed')
          .map((brewery) => brewery.city)
      );
      dispatch({ type: 'STATE', value: state, cities });
    } catch (_error) {
      if (requestId === locationRequestId.current) {
        setActionError('Could not load cities for that region.');
      }
    } finally {
      if (requestId === locationRequestId.current) setLocationLoading('');
    }
  }

  async function handleSearch() {
    if (!filters.country || !filters.state || !filters.city) {
      setActionError('Choose a country, region, and city before searching.');
      return;
    }

    setActionError('');
    setSearchLoading(true);
    try {
      const breweries = await getBreweries({
        country: filters.country,
        state: filters.state,
        city: filters.city,
      });
      const openBreweries = breweries.filter(
        (brewery) => brewery.brewery_type !== 'closed'
      );
      navigation.navigate('Results', {
        breweries: openBreweries,
        country: filters.country,
        region: filters.state,
        city: filters.city,
        location: `${filters.city}, ${getRegionLabel(filters.state)}, ${filters.country}`,
      });
    } catch (_error) {
      setActionError('Could not search breweries. Check your connection and try again.');
    } finally {
      setSearchLoading(false);
    }
  }

  async function handleRandom() {
    setActionError('');
    setRandomLoading(true);

    try {
      let brewery = null;
      for (let attempt = 0; attempt < 3 && !brewery; attempt += 1) {
        const candidate = await getRandomBrewery();
        if (candidate?.brewery_type !== 'closed') brewery = candidate;
      }

      if (!brewery) {
        throw new Error('No open brewery was returned');
      }

      navigation.navigate('Details', { brewery, fromRandom: true });
    } catch (_error) {
      setActionError('Could not load a random brewery. Please try again.');
    } finally {
      setRandomLoading(false);
    }
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <PrideAccent theme={theme} backgroundColor={theme.background} borderRadius={0} />
      <ScrollView
        contentContainerStyle={[styles.content, compact && styles.compactContent]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.themeRow, compact && styles.compactThemeRow]}>
          <View
            accessibilityRole="radiogroup"
            accessibilityLabel="Color theme"
            style={[
              styles.themeControl,
              wrapThemeOptions && styles.wrappedThemeControl,
              { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
            ]}
          >
            <PrideAccent theme={theme} backgroundColor={theme.surfaceAlt} borderRadius={21} />
            {[
              { id: 'light', label: 'Light', icon: 'sunny-outline' },
              { id: 'dark', label: 'Dark', icon: 'moon-outline' },
              { id: 'classic', label: 'Classic', icon: 'beer-outline' },
              { id: 'magic', label: 'Community' },
            ].map((option) => {
              const selected = themeMode === option.id;
              return (
                <Pressable
                  key={option.id}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  aria-checked={selected}
                  accessibilityLabel={`${option.label} theme`}
                  onPress={() => onThemeModeChange(option.id)}
                  style={({ pressed }) => [
                    styles.themeOption,
                    option.id === 'magic' && styles.communityThemeOption,
                    compactThemeOptions && styles.compactThemeOption,
                    wrapThemeOptions && styles.wrappedThemeOption,
                    selected && [
                      styles.themeOptionSelected,
                      { backgroundColor: theme.surface, borderColor: theme.border },
                    ],
                    pressed && styles.buttonPressed,
                  ]}
                >
                  {selected && <PrideAccent theme={theme} backgroundColor={theme.surface} borderRadius={17} />}
                  {option.id === 'magic' ? (
                    <RainbowMoon size={compactThemeOptions ? 13 : 15} />
                  ) : (
                    <Ionicons
                      name={option.icon}
                      size={compactThemeOptions ? 13 : 15}
                      color={selected ? theme.raspberryPale : theme.textMuted}
                    />
                  )}
                  <Text
                    style={[
                      styles.themeText,
                      compactThemeOptions && styles.compactThemeText,
                      { color: selected ? theme.raspberryPale : theme.textMuted },
                    ]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
        <Header
          title="Discover Your Next Brewery"
          theme={theme}
          isHome
          compact={compact}
          brandColor={theme.brand}
          selectedCountry={filters.country}
        />

        {metaLoading && (
          <View style={styles.initialLoading}>
            <ActivityIndicator size="small" color={theme.greenLight} />
            <Text style={[styles.initialLoadingText, { color: theme.textMuted }]}>
              Loading locations...
            </Text>
          </View>
        )}

        <SelectionField
          label="Country"
          value={filters.country}
          options={filters.countries}
          clearOptionLabel=""
          showClearOptionLabel={false}
          onSelect={handleCountrySelect}
          disabled={metaLoading || filters.countries.length === 0}
          theme={theme}
          compact={compact}
        />
        <SelectionField
          label="State / Province / Region"
          value={filters.state}
          options={filters.states}
          clearOptionLabel=""
          showClearOptionLabel={false}
          getOptionLabel={getRegionLabel}
          getOptionShortLabel={getShortRegionLabel}
          getOptionImage={getRegionImage}
          getOptionBadge={getRegionBadge}
          onSelect={handleStateSelect}
          disabled={!filters.country || locationLoading === 'state'}
          loading={locationLoading === 'state'}
          theme={theme}
          compact={compact}
        />
        <SelectionField
          label="City"
          optionIcon="location-outline"
          value={filters.city}
          options={filters.cities}
          clearOptionLabel=""
          showClearOptionLabel={false}
          onSelect={(city) => {
            setActionError('');
            dispatch({ type: 'CITY', value: city });
          }}
          disabled={!filters.state || locationLoading === 'city'}
          loading={locationLoading === 'city'}
          theme={theme}
          compact={compact}
        />

        {(actionError || metaError) && (
          <View style={[styles.errorBox, { backgroundColor: theme.dangerSurface }]}>
            <Ionicons name="warning-outline" size={20} color={theme.danger} />
            <Text style={[styles.errorText, { color: theme.danger }]}>
              {actionError || metaError}
            </Text>
          </View>
        )}

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: searchDisabled, busy: searchLoading }}
          disabled={searchDisabled}
          onPress={handleSearch}
          style={({ pressed }) => [
            styles.primaryButton,
            compact && styles.compactButton,
            { backgroundColor: theme.primaryButton },
            pressed && styles.buttonPressed,
            searchDisabled && (theme.prideColors
              ? { backgroundColor: theme.disabledSurface }
              : styles.buttonDisabled),
          ]}
        >
          <PrideAccent theme={theme} backgroundColor={searchDisabled && theme.prideColors ? theme.disabledSurface : theme.primaryButton} muted={searchDisabled} />
          {searchLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Text style={styles.buttonText}>Search Breweries</Text>
              <Ionicons name="search" size={24} color="#FFFFFF" />
            </>
          )}
        </Pressable>

        <Pressable
          accessibilityRole="button"
          disabled={randomLoading}
          onPress={handleRandom}
          style={({ pressed }) => [
            styles.randomButton,
            compact && styles.compactButton,
            compact && styles.compactRandomButton,
            { backgroundColor: theme.secondaryButton },
            pressed && styles.buttonPressed,
            randomLoading && (theme.prideColors
              ? { backgroundColor: theme.disabledSurface }
              : styles.buttonDisabled),
          ]}
        >
          <PrideAccent theme={theme} backgroundColor={randomLoading && theme.prideColors ? theme.disabledSurface : theme.secondaryButton} muted={randomLoading} />
          {randomLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Text style={styles.buttonText}>Random Brewery</Text>
              <View style={styles.randomIcon}>
                <Ionicons name="earth-outline" size={24} color="#FFFFFF" />
                <Ionicons
                  name="help-circle"
                  size={14}
                  color="#FFFFFF"
                  style={[
                    styles.randomIconBadge,
                    { backgroundColor: theme.secondaryButton },
                  ]}
                />
              </View>
            </>
          )}
        </Pressable>

        <View style={[styles.attributionContainer, compact && styles.compactAttributionContainer, desktopWeb && styles.desktopAttributionContainer]}>
          <PintFacts
            theme={theme}
            compact={compact}
            onOpenGlossary={() => navigation.navigate('BeerGlossary')}
          />
          <Text style={[styles.attribution, { color: theme.raspberryPale }]}>
            Data provided by Open Brewery DB
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  themeRow: {
    alignSelf: 'stretch',
    marginHorizontal: -12,
    alignItems: 'center',
    marginBottom: 24,
  },
  themeControl: {
    width: '100%',
    height: 42,
    maxWidth: 480,
    borderWidth: 1,
    borderRadius: 21,
    padding: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  themeOption: {
    flex: 0.85,
    height: 34,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 17,
    paddingHorizontal: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  communityThemeOption: { flexGrow: 1.45 },
  themeOptionSelected: {
    borderWidth: 1,
  },
  wrappedThemeControl: {
    height: 'auto',
    flexWrap: 'wrap',
    alignItems: 'stretch',
  },
  compactThemeOption: {
    paddingHorizontal: 0,
    gap: 2,
  },
  wrappedThemeOption: {
    flexBasis: '50%',
    flexGrow: 0,
    height: 'auto',
    minHeight: 44,
    paddingVertical: 4,
  },
  themeText: {
    fontSize: 13,
    fontWeight: '800',
    flexShrink: 1,
  },
  compactThemeText: { fontSize: 11 },
  safeArea: {
    flex: 1,
    backgroundColor: defaultTheme.background,
  },
  content: {
    flexGrow: 1,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 24,
  },
  compactContent: { paddingTop: 0, paddingBottom: 0 },
  compactThemeRow: { marginBottom: 0 },
  compactButton: { height: 44 },
  compactRandomButton: { marginTop: 2 },
  compactAttributionContainer: { paddingTop: 0 },
  desktopAttributionContainer: { flexGrow: 0 },
  initialLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  initialLoadingText: {
    color: defaultTheme.textMuted,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 8,
    backgroundColor: defaultTheme.dangerSurface,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    flex: 1,
    color: defaultTheme.danger,
  },
  primaryButton: {
    height: 56,
    borderRadius: 8,
    backgroundColor: defaultTheme.green,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  randomButton: {
    height: 56,
    borderRadius: 8,
    backgroundColor: defaultTheme.raspberry,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  randomIcon: {
    width: 29,
    height: 27,
    justifyContent: 'center',
  },
  randomIconBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    borderRadius: 7,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  attributionContainer: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingTop: 18,
  },
  attribution: {
    textAlign: 'center',
    color: defaultTheme.textMuted,
    fontSize: 11,
    fontStyle: 'italic',
  },
});
