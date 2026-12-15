import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Animated, Easing, Linking, Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { brewingSteps } from '../data/brewingSteps';
import { beerBeyondFacts } from '../data/beerBeyondFacts';
import { FloatingSheet } from './FloatingSheet';
import { PipScene } from './PipScene';
import { PrideAccent } from './PrideAccent';
import { useReducedMotion } from '../hooks/useReducedMotion';

const slides = [...brewingSteps, ...beerBeyondFacts];
const titles = slides.map((item) => item.title);
const descriptions = slides.map((item) => item.text);

function UniformSlideText({ texts, index, textStyle, containerStyle, heading = false }) {
  const [heights, setHeights] = useState(() => texts.map(() => 0));
  return (
    <View style={[containerStyle, { minHeight: Math.max(0, ...heights) }]}>
      {texts.map((text, itemIndex) => (
        <Text
          key={itemIndex}
          accessibilityRole={heading && index === itemIndex ? 'header' : undefined}
          accessibilityElementsHidden={index !== itemIndex}
          aria-hidden={index !== itemIndex}
          importantForAccessibility={index === itemIndex ? 'auto' : 'no-hide-descendants'}
          onLayout={({ nativeEvent }) => {
            const height = nativeEvent.layout.height;
            setHeights((current) => {
              if (current[itemIndex] === height) return current;
              const next = [...current];
              next[itemIndex] = height;
              return next;
            });
          }}
          style={[textStyle, index !== itemIndex && styles.measuringText]}
        >{text}</Text>
      ))}
    </View>
  );
}

export function BrewingGuide({ theme, visible = true, onClose, onDismiss }) {
  const [position, setPosition] = useState(0);
  const [sourceError, setSourceError] = useState(null);
  const sourceErrorMessage = sourceError?.position === position ? sourceError.message : '';
  const index = Math.min(position, brewingSteps.length - 1);
  const beyond = position >= brewingSteps.length;
  const { width, fontScale } = useWindowDimensions();
  const measurementKey = `${width}:${fontScale}`;
  const reduceMotion = useReducedMotion();
  const [gestureProgress] = useState(() => new Animated.Value(0));
  const step = slides[position];
  const last = position === brewingSteps.length - 1;
  const speakerPose = ['welcome', 'point', 'emphasis'][position % 3];
  useEffect(() => {
    gestureProgress.setValue(0);
    if (reduceMotion || !visible) return;
    const animation = Animated.sequence([
      Animated.timing(gestureProgress, { toValue: 1, duration: speakerPose === 'welcome' ? 450 : 300, easing: Easing.out(Easing.cubic), useNativeDriver: Platform.OS !== 'web' }),
      Animated.delay(speakerPose === 'point' ? 300 : 160),
      Animated.timing(gestureProgress, { toValue: 0, duration: 450, easing: Easing.inOut(Easing.cubic), useNativeDriver: Platform.OS !== 'web' }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [gestureProgress, position, reduceMotion, speakerPose, visible]);

  function next() {
    setSourceError(null);
    setPosition((current) => current < slides.length - 1 ? current + 1 : brewingSteps.length);
  }

  function previous() {
    setSourceError(null);
    setPosition((current) => Math.max(0, current - 1));
  }

  async function openSource() {
    setSourceError(null);
    try {
      await Linking.openURL(step.source.url);
    } catch (error) {
      console.warn('Unable to open brewing fact source:', error);
      setSourceError({ position, message: 'Could not open this source. Please try again.' });
    }
  }

  return (
    <FloatingSheet visible={visible} title="Brewing Basics and Beyond with Pip-Pip" theme={theme} onClose={onClose} onDismiss={onDismiss} closeLabel="Close brewing guide" footer={
      <View style={styles.controls}>
        <Pressable accessibilityRole="button" accessibilityLabel={beyond ? 'Previous fact or brewing step' : 'Previous brewing step'} accessibilityState={{ disabled: position === 0 || !visible }} disabled={position === 0 || !visible} onPress={previous}
          style={({ pressed }) => [styles.button, { borderColor: theme.secondaryButton, backgroundColor: theme.secondaryButton }, position === 0 && (theme.prideColors ? { backgroundColor: theme.disabledSurface } : styles.disabled), pressed && styles.pressed]}>
          <PrideAccent theme={theme} backgroundColor={position === 0 && theme.prideColors ? theme.disabledSurface : theme.secondaryButton} muted={position === 0} />
          <Ionicons name="chevron-back" size={20} color={position === 0 && theme.prideColors ? theme.textMuted : '#FFFFFF'} accessible={false} />
          <Text style={[styles.nextText, position === 0 && theme.prideColors && { color: theme.textMuted }]}>Prev</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={beyond ? 'Next beer fact' : last ? 'Explore beer facts and historical quotes' : 'Next brewing step'} disabled={!visible} onPress={next}
          style={({ pressed }) => [styles.button, styles.nextButton, { backgroundColor: theme.primaryButton, borderColor: theme.primaryButton }, pressed && styles.pressed]}>
          <PrideAccent theme={theme} backgroundColor={theme.primaryButton} />
          <Text style={styles.nextText}>{last ? 'Beyond!' : 'Next'}</Text>
          <Ionicons name="chevron-forward" size={20} color="#FFFFFF" accessible={false} />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Finish brewing guide" disabled={!visible} onPress={onClose}
          style={({ pressed }) => [styles.button, { backgroundColor: theme.primaryButton, borderColor: theme.primaryButton }, pressed && styles.pressed]}>
          <PrideAccent theme={theme} backgroundColor={theme.primaryButton} />
          <Text style={styles.nextText}>Done</Text>
          <Ionicons name="checkmark" size={20} color="#FFFFFF" accessible={false} />
        </Pressable>
      </View>
    }>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.disclaimer, { color: theme.textMuted }]}>General brewing, dated facts and historical quotes. Statistics are not drinking targets.</Text>
        <Text accessibilityLiveRegion="polite" style={[styles.progress, { color: theme.brand }]}>Step {index + 1} of {brewingSteps.length}{beyond ? ` | Fact ${position - brewingSteps.length + 1} of ${beerBeyondFacts.length}` : ''}</Text>
        <View style={styles.illustration} accessible accessibilityRole="image" accessibilityLabel={`Pip-Pip explains ${step.title.toLowerCase()}`}>
          <View style={styles.pip}><PipScene theme={theme} showBackdrop={false} showPortal={Boolean(theme.prideColors)} armPose="extended" gestureProgress={gestureProgress} speakerPose={speakerPose} /></View>
          <View style={[styles.icon, { backgroundColor: theme.surfaceAlt }]}>
            <PrideAccent theme={theme} backgroundColor={theme.surfaceAlt} borderRadius={12} />
            <Ionicons name={step.icons[0]} size={36} color={theme.brand} accessible={false} />
          </View>
          <Ionicons name="arrow-forward" size={18} color={theme.brand} accessible={false} />
          <View style={[styles.icon, { backgroundColor: theme.surfaceAlt }]}>
            <PrideAccent theme={theme} backgroundColor={theme.surfaceAlt} borderRadius={12} />
            <Ionicons name={step.icons[1]} size={36} color={theme.brand} accessible={false} />
          </View>
        </View>
        <UniformSlideText key={`title:${measurementKey}`} texts={titles} index={position} heading containerStyle={styles.titleRegion} textStyle={[styles.stepTitle, { color: theme.brand }]} />
        <UniformSlideText key={`body:${measurementKey}`} texts={descriptions} index={position} textStyle={[styles.body, { color: theme.text }]} />
        <View style={styles.source}>
          {beyond ? (
            <Pressable accessibilityRole="link" accessibilityLabel={`View source: ${step.source.name}`} accessibilityHint="Opens the reference in your browser." disabled={!visible} onPress={openSource} style={styles.sourceLink}>
              <Text style={[styles.sourceText, { color: theme.brand }]}>View source{step.source.year ? ` (${step.source.year})` : ' / historical quote'}</Text>
            </Pressable>
          ) : <Text style={[styles.disclaimer, { color: theme.textMuted }]}>Continue after step 10 for facts, history and quotes.</Text>}
        </View>
        {sourceErrorMessage ? <Text accessibilityRole="alert" style={{ color: theme.text }}>{sourceErrorMessage}</Text> : null}
      </ScrollView>
    </FloatingSheet>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 16 },
  disclaimer: { fontSize: 12, lineHeight: 18, textAlign: 'center', marginBottom: 12 },
  progress: { fontSize: 14, fontWeight: '700', textAlign: 'center' },
  illustration: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginVertical: 12 },
  pip: { width: 76 },
  icon: { width: 56, height: 56, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  stepTitle: { fontSize: 20, lineHeight: 26, fontWeight: '700', textAlign: 'center' },
  titleRegion: { marginBottom: 10 },
  measuringText: { position: 'absolute', left: 0, right: 0, top: 0, opacity: 0 },
  body: { fontSize: 16, lineHeight: 23 },
  source: { minHeight: 44, marginTop: 8, justifyContent: 'center' },
  sourceLink: { minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  sourceText: { fontSize: 13, textDecorationLine: 'underline', textAlign: 'center' },
  controls: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
  button: { minWidth: 72, minHeight: 44, paddingHorizontal: 8, borderRadius: 8, borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  nextButton: { flexGrow: 1, flexBasis: 94, minWidth: 94 },
  nextText: { color: '#FFFFFF', fontWeight: '700' },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.75 },
});
