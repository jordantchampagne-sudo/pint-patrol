import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme as defaultTheme } from '../theme';
import { PrideAccent } from './PrideAccent';
import { FlagRibbon } from './FlagRibbon';
import { PipScene } from './PipScene';
import { greetingLanguages } from '../data/greetings';

export function Header({ title, theme = defaultTheme, isHome = false, brandColor, compact = false, showPip = false, pipFrame = 'magnifier', brandFirst = false, showTitles = true, selectedCountry = '', speechText = greetingLanguages.en.text, speechLanguage = 'en', speechRomanization = '', speechHint = '', speechActionHint = 'Opens a country flag and language picker.', onSpeechPress, onPipPress }) {
  const titleFirst = showTitles && brandFirst && !isHome;
  const SpeechBubble = onSpeechPress ? Pressable : View;
  const PipLogo = onPipPress ? Pressable : View;
  const bubbleStyle = [styles.speechBubble, pipFrame === 'beer' && styles.beerSpeechBubble, { backgroundColor: theme.factBubbleSurface ?? theme.surfaceAlt, borderColor: theme.factBubbleBorder ?? theme.border }];
  return (
    <View style={[styles.container, isHome && styles.homeContainer, isHome && compact && styles.compactContainer, !isHome && compact && styles.compactDetailsContainer]}>
      {isHome && showTitles && (
        <>
          <Text style={[styles.homeName, compact && styles.compactName, { color: brandColor || theme.brand }]}>Pint Patrol</Text>
          <FlagRibbon theme={theme} compact={compact} flanking selectedCountry={selectedCountry}>
            <View style={[styles.iconCircle, styles.homeIconCircle, compact && styles.compactIconCircle, { backgroundColor: theme.surfaceAlt }]}>
              <PrideAccent theme={theme} backgroundColor={theme.surfaceAlt} circular />
              <Ionicons name="beer-sharp" size={compact ? 32 : 46} color={theme.raspberryPale} accessible={false} />
            </View>
          </FlagRibbon>
        </>
      )}
      {titleFirst && (
        <View style={styles.titleGroup}>
          <Text style={[styles.title, compact && styles.compactTitle, { color: theme.brand }]}>Pint Patrol</Text>
          <Text style={[styles.appName, { color: theme.text }]}>{title}</Text>
        </View>
      )}
      <View style={[styles.logoRow, showPip && pipFrame === 'beer' && styles.beerRow]}>
        {!isHome && <View style={[styles.brandRow, showPip && pipFrame === 'beer' && styles.beerRow, showPip && pipFrame === 'beer' && compact && styles.compactBeerRow]}>
          <PipLogo onPress={onPipPress} accessibilityRole={onPipPress ? 'button' : undefined} accessibilityLabel={onPipPress ? 'Learn how beer is made with Pip-Pip' : undefined} style={[styles.iconCircle, isHome && styles.homeIconCircle, isHome && compact && styles.compactIconCircle, showPip && styles.searchLogo, showPip && pipFrame === 'beer' && styles.beerLogo, showPip && pipFrame === 'beer' && compact && styles.compactBeerLogo, { backgroundColor: showPip ? 'transparent' : theme.surfaceAlt }]}>
            {!showPip && <PrideAccent theme={theme} backgroundColor={theme.surfaceAlt} circular />}
            {showPip && pipFrame === 'beer' ? (
              <View style={[styles.beerPose, compact && styles.compactBeerPose]} accessible accessibilityRole="image" accessibilityLabel="Pip-Pip holding two beer mugs">
                <View style={styles.beerPosePip}>
                  <PipScene theme={theme} compact showBackdrop={false} showPortal={false} armPose="holding" />
                </View>
                <Ionicons name="beer-sharp" size={24} color={theme.raspberryPale} style={styles.leftBeer} accessible={false} />
                <Ionicons name="beer-sharp" size={24} color={theme.raspberryPale} style={styles.rightBeer} accessible={false} />
              </View>
            ) : showPip ? (
              <View style={styles.magnifier} accessible accessibilityRole="image" accessibilityLabel="Pip-Pip emerging from a magnifying glass">
                <View style={[styles.magnifierHandle, { backgroundColor: theme.raspberryPale }]}>
                  {theme.prideColors && <View style={styles.handleColors}>{theme.prideColors.map((color) => <View key={color} style={{ flex: 1, backgroundColor: color }} />)}</View>}
                </View>
                <View style={[styles.magnifierLens, { backgroundColor: theme.mascotSky, borderColor: theme.raspberryPale, borderWidth: theme.prideColors ? 0 : 3 }]}>
                  <PrideAccent theme={theme} backgroundColor={theme.mascotSky} circular />
                  <PipScene theme={theme} compact showBackdrop={false} showPortal={false} armPose="extended" />
                </View>
              </View>
            ) : (
              <Ionicons name="beer-sharp" size={isHome ? (compact ? 32 : 46) : 38} color={theme.raspberryPale} />
            )}
          </PipLogo>
          {showPip && (pipFrame === 'beer' || onPipPress) && (
            <SpeechBubble
              accessibilityRole={onSpeechPress ? 'button' : undefined}
              accessibilityLabel={onSpeechPress ? `${speechText} ${speechRomanization} ${speechHint}`.trim() : undefined}
              accessibilityHint={onSpeechPress ? speechActionHint : undefined}
              onPress={onSpeechPress}
              style={onSpeechPress ? ({ pressed }) => [bubbleStyle, pressed && styles.pressed] : bubbleStyle}
            >
              <PrideAccent theme={theme} backgroundColor={theme.factBubbleSurface ?? theme.surfaceAlt} borderRadius={10} />
              <Text accessibilityLiveRegion="polite" accessibilityLanguage={speechLanguage} style={[styles.speechText, { color: theme.text }]}>{speechText}</Text>
              {Boolean(speechRomanization) && <Text accessibilityLanguage="en" style={[styles.speechRomanization, { color: theme.text }]}>{speechRomanization}</Text>}
              {Boolean(speechHint) && <Text style={[styles.speechHint, { color: theme.text }]}>{speechHint}</Text>}
              <View style={[styles.speechTail, { backgroundColor: theme.factBubbleSurface ?? theme.surfaceAlt, borderColor: theme.factBubbleBorder ?? theme.border }]} />
            </SpeechBubble>
          )}
        </View>}
        {showTitles && !titleFirst && (
          <Text style={[styles.title, isHome && styles.tagline, isHome && compact && styles.compactTagline, { color: isHome ? theme.text : theme.brand }]}>
            {title}
          </Text>
        )}
      </View>
      {showTitles && !isHome && !titleFirst && (
        <Text style={[styles.appName, { color: theme.brand }]}>Pint Patrol</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 18,
  },
  homeContainer: {
    marginBottom: 28,
  },
  compactContainer: { marginBottom: 2 },
  compactDetailsContainer: { marginBottom: 8 },
  compactTitle: { fontSize: 22 },
  compactName: { fontSize: 24, marginBottom: 0 },
  compactIconCircle: { width: 44, height: 44, borderRadius: 22 },
  compactTagline: { fontSize: 15 },
  logoRow: {
    alignItems: 'center',
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
  titleGroup: { alignItems: 'center', marginBottom: 14 },
  beerRow: { width: '100%' },
  compactBeerRow: { justifyContent: 'flex-start' },
  searchLogo: { borderRadius: 0 },
  speechBubble: { maxWidth: 220, minHeight: 44, flexShrink: 1, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, transform: [{ translateX: -8 }, { translateY: -10 }] },
  beerSpeechBubble: { transform: [{ translateX: -8 }] },
  pressed: { opacity: 0.75 },
  speechText: { fontSize: 13, lineHeight: 18, fontWeight: '600', textAlign: 'center' },
  speechHint: { fontSize: 11, lineHeight: 14, textAlign: 'center', marginTop: 4 },
  speechRomanization: { fontSize: 12, lineHeight: 16, textAlign: 'center', marginTop: 4 },
  speechTail: { position: 'absolute', left: -5, top: '50%', marginTop: -5, width: 10, height: 10, borderLeftWidth: 1, borderBottomWidth: 1, transform: [{ rotate: '45deg' }] },
  beerLogo: { width: 94 },
  compactBeerLogo: { width: 78, height: 62 },
  compactBeerPose: { transform: [{ scale: 0.82 }] },
  beerPose: { width: 94, height: 74 },
  beerPosePip: { position: 'absolute', left: 25, top: 9, width: 44 },
  leftBeer: { position: 'absolute', left: 5, top: 20 },
  rightBeer: { position: 'absolute', right: 5, top: 20, transform: [{ scaleX: -1 }] },
  magnifier: { width: 74, height: 74 },
  magnifierHandle: { position: 'absolute', left: 52, top: 58, width: 22, height: 7, borderRadius: 4, overflow: 'hidden', transform: [{ rotate: '45deg' }] },
  handleColors: { flex: 1, flexDirection: 'row' },
  magnifierLens: { position: 'absolute', left: 0, top: 0, width: 64, height: 64, borderRadius: 32, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  iconCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: defaultTheme.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  homeIconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  title: {
    color: defaultTheme.text,
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
  },
  homeName: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 10,
  },
  tagline: {
    fontSize: 18,
  },
  appName: {
    color: defaultTheme.greenLight,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
});
