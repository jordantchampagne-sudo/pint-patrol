import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { RainbowMoon } from './RainbowMoon';
import { PrideAccent } from './PrideAccent';
import { FlagRibbon } from './FlagRibbon';

const backIcons = {
  sunny: 'sunny-outline',
  moon: 'moon-outline',
  beer: 'beer-outline',
};

export function BackBar({ onBack, theme, children, showFlags = false, compact = false, centeredTitle = false, narrow = false, stackedTitle = false, onCountryPress, selectedCountry = '', fullWidth = false }) {
  const color = theme.brand ?? theme.text;
  const icon = backIcons[theme.mascotSkyIcon];
  const iconSize = narrow ? 16 : 18;
  return (
    <View style={[styles.bar, fullWidth && styles.fullWidthBar, showFlags && styles.flagBar, compact && styles.compactBar, { borderBottomColor: theme.border }]}>
      {showFlags && (
        <>
          <FlagRibbon theme={theme} compact={compact} onCountryPress={onCountryPress} selectedCountry={selectedCountry} />
          <View style={[styles.flagDivider, compact && styles.compactDivider, { borderBottomColor: theme.border }]} />
        </>
      )}
      <View style={[styles.row, children && !centeredTitle && styles.withAccessory, centeredTitle && styles.centeredRow]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={onBack}
          style={({ pressed }) => [
            styles.button,
            narrow && styles.narrowButton,
            centeredTitle && !stackedTitle && styles.floatingButton,
            children && styles.accessoryButton,
            { backgroundColor: theme.surface, borderColor: color },
            pressed && styles.pressed,
          ]}
        >
          <PrideAccent theme={theme} backgroundColor={theme.surface} />
          <Ionicons name="arrow-back" size={iconSize} color={color} />
          <Text style={[styles.text, narrow && styles.narrowText, { color }]}>Back</Text>
          {theme.mascotSkyIcon === 'rainbow-moon' ? (
            <RainbowMoon size={iconSize} />
          ) : icon ? (
            <Ionicons name={icon} size={iconSize} color={color} accessible={false} />
          ) : null}
        </Pressable>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 22, paddingVertical: 8, borderBottomWidth: 1 },
  fullWidthBar: { maxWidth: '100%' },
  flagBar: { borderBottomWidth: 0 },
  compactBar: { paddingVertical: 6 },
  compactDivider: { marginTop: 6, marginBottom: 6 },
  flagDivider: { borderBottomWidth: 1, marginTop: 10, marginBottom: 8 },
  row: { width: '100%', maxWidth: 476, alignSelf: 'center' },
  centeredRow: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  floatingButton: { position: 'absolute', left: 0, top: 0 },
  narrowButton: { paddingHorizontal: 6, gap: 4 },
  narrowText: { fontSize: 12 },
  withAccessory: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  accessoryButton: { alignSelf: 'center' },
  button: { minWidth: 80, minHeight: 48, alignSelf: 'flex-start', paddingHorizontal: 10, borderRadius: 8, borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  text: { fontSize: 14, fontWeight: '600' },
  pressed: { opacity: 0.75 },
});
