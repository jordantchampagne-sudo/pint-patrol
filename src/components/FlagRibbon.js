import { Image, Pressable, StyleSheet, View } from 'react-native';
import { countryFlags, flagAspectRatio } from '../theme';
import { allPrideFlagTypes, PrideFlag } from './PrideFlag';

export function FlagRibbon({ theme, compact = false, flanking = false, selectedCountry = '', onCountryPress, countryOnly = false, touchTargets = false, children }) {
  const prideFlags = theme.prideColors && !countryOnly;
  const items = prideFlags
    ? allPrideFlagTypes.map((type) => ({ id: type, type }))
    : Object.entries(countryFlags).map(([country, source]) => ({ id: country, source }));

  function renderFlag(item) {
    const height = flanking && compact ? 12 : compact ? 14 : 20;
    if (item.type) {
      return <PrideFlag key={item.id} type={item.type} theme={theme} compact={compact} mini={flanking && compact} />;
    }
    const cellStyle = [styles.cell, compact && styles.compactFlag, flanking && compact && styles.miniFlag, touchTargets && styles.touchFlag];
    const flag = (
      <View style={[styles.countryFlag, { height }, selectedCountry === item.id && { borderColor: theme.brand }]}>
        <Image source={item.source} style={styles.image} resizeMode="stretch" accessibilityRole="image" accessibilityLabel={`${item.id} flag`} />
      </View>
    );
    return onCountryPress ? (
      <Pressable
        key={item.id}
        accessibilityRole="button"
        accessibilityLabel={`${item.id} flag: translate Pip-Pip's greeting`}
        accessibilityHint="Tap again to cycle available languages."
        onPress={() => onCountryPress(item.id)}
        style={({ pressed }) => [cellStyle, pressed && styles.pressed]}
      >{flag}</Pressable>
    ) : <View key={item.id} style={cellStyle}>{flag}</View>;
  }

  if (flanking) {
    const centerId = prideFlags ? 'progress' : countryFlags[selectedCountry] ? selectedCountry : items[0].id;
    const center = items.find((item) => item.id === centerId);
    const sides = items.filter((item) => item.id !== centerId);
    const split = Math.ceil(sides.length / 2);
    return (
      <View style={styles.arrangement}>
        <View style={styles.flankingRow}>
          <View style={[styles.side, compact && styles.compactSide]}>{sides.slice(0, split).map(renderFlag)}</View>
          {children}
          <View style={[styles.side, compact && styles.compactSide]}>{sides.slice(split).map(renderFlag)}</View>
        </View>
        <View style={[styles.bottomFlag, compact && styles.compactBottomFlag]}>{renderFlag(center)}</View>
      </View>
    );
  }

  return (
    <View style={styles.ribbon}>
      {items.map(renderFlag)}
    </View>
  );
}

const styles = StyleSheet.create({
  ribbon: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4 },
  cell: { width: 44, height: 20, alignItems: 'center', justifyContent: 'center' },
  countryFlag: { aspectRatio: flagAspectRatio, borderWidth: 1, borderRadius: 2, borderColor: '#202A2E', backgroundColor: 'transparent', overflow: 'hidden' },
  compactFlag: { width: 34, height: 14 },
  miniFlag: { width: 21, height: 12 },
  touchFlag: { width: 44, height: 44 },
  arrangement: { width: '100%', alignItems: 'center' },
  flankingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
  side: { width: 140, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4, flexShrink: 1 },
  compactSide: { width: 90, gap: 2 },
  bottomFlag: { marginTop: 4 },
  compactBottomFlag: { marginTop: 0 },
  image: { width: '100%', height: '100%' },
  pressed: { opacity: 0.65 },
});
