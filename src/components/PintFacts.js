import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Animated,
  AppState,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { beerFacts as facts } from '../data/beerFacts';
import { PrideAccent } from './PrideAccent';
import { KeggieHops } from './KeggieHops';
import { PipBackdrop, PipScene } from './PipScene';
import { useReducedMotion } from '../hooks/useReducedMotion';

const grassPositions = [
  { top: '18%', left: '7%' },
  { top: '25%', left: '47%' },
  { top: '31%', left: '86%' },
  { top: '38%', left: '65%' },
  { top: '43%', left: '11%' },
  { top: '49%', left: '25%' },
  { top: '56%', left: '62%' },
  { top: '63%', left: '38%' },
  { top: '65%', left: '90%' },
  { top: '70%', left: '9%' },
  { top: '73%', left: '70%' },
  { top: '77%', left: '48%' },
  { top: '84%', left: '82%' },
];

function FactWindow({ compact, bubbleText, progress, direction, index, responder }) {
  const [maxHeight, setMaxHeight] = useState(0);

  return (
    <View style={[styles.factWindow, compact && styles.compactFactWindow, { minHeight: Math.max(compact ? 16 : 72, maxHeight) }]} {...responder.panHandlers}>
      <View pointerEvents="none" accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden style={styles.factMeasurements}>
        {facts.map((fact, factIndex) => (
          <Text
            key={factIndex}
            style={[styles.fact, compact && styles.compactFact, styles.measuringFact]}
            onLayout={({ nativeEvent }) => {
              const height = nativeEvent.layout.height;
              setMaxHeight((current) => Math.max(current, height));
            }}
          >{fact}</Text>
        ))}
      </View>
      <Animated.Text
        style={[
          styles.fact,
          compact && styles.compactFact,
          {
            color: bubbleText,
            opacity: progress,
            transform: [{
              translateX: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [direction * 24, 0],
              }),
            }],
          },
        ]}
      >
        {facts[index]}
      </Animated.Text>
    </View>
  );
}

export function PintFacts({ theme, compact = false, onOpenGlossary }) {
  const [index, setIndex] = useState(0);
  const [environmentHeight, setEnvironmentHeight] = useState(compact ? 180 : 220);
  const [horizonY, setHorizonY] = useState(null);
  const [paused, setPaused] = useState(false);
  const [appState, setAppState] = useState(AppState.currentState);
  const reduceMotion = useReducedMotion();
  const { width, fontScale } = useWindowDimensions();
  const focused = useIsFocused();
  const [progress] = useState(() => new Animated.Value(1));
  const [direction, setDirection] = useState(1);
  const visible = focused && appState === 'active';
  const bubbleSurface = theme.prideColors ? '#FFF6DF' : (theme.factBubbleSurface ?? theme.surfaceAlt);
  const bubbleBorder = theme.prideColors ? '#6A3F72' : (theme.factBubbleBorder ?? theme.border);
  const bubbleText = theme.prideColors ? '#312046' : theme.text;

  useEffect(() => {
    const subscription = AppState.addEventListener('change', setAppState);
    return () => subscription.remove();
  }, []);

  const advance = useCallback((step) => {
    setDirection(step);
    setIndex((current) => (current + step + facts.length) % facts.length);
  }, []);

  const browse = useCallback((step) => {
    setPaused(true);
    advance(step);
  }, [advance]);

  useEffect(() => {
    if (paused || !visible) return;
    const timer = setInterval(() => advance(1), 45000);
    return () => clearInterval(timer);
  }, [advance, paused, visible]);

  useEffect(() => {
    if (reduceMotion || !visible) {
      progress.setValue(1);
      return;
    }
    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 400,
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start();
    return () => animation.stop();
  }, [index, progress, reduceMotion, visible]);

  const responder = useMemo(() => PanResponder.create({
    onMoveShouldSetPanResponder: (_, { dx, dy }) =>
      Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.5,
    onPanResponderRelease: (_, { dx }) => {
      if (Math.abs(dx) >= 40) browse(dx < 0 ? 1 : -1);
    },
  }), [browse]);

  const pipMascot = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Pip-Pip: open beer glossary"
      accessibilityHint="Pip-Pip is a pint glass, accompanied by Muggsy Wort, a keg-and-beer-glass dog by a fence, and Keggie Hops, a three-legged cat perched in a tree."
      onPress={onOpenGlossary}
      style={({ pressed }) => [styles.sceneButton, pressed && styles.pressed]}
    >
      {!theme.prideColors && <View pointerEvents="none" style={[styles.groundShadow, styles.pipShadow, compact && styles.compactPipShadow]} />}
      <View style={[styles.raisedPip, compact && !theme.prideColors && styles.compactRaisedPip]}>
        <PipScene theme={theme} compact={compact} showBackdrop={false} armPose="extended" />
      </View>
    </Pressable>
  );

  const companionDialogue = (
    <View style={[styles.dialogueRow, theme.prideColors && styles.prideDialogueRow, compact && styles.compactDialogueRow]}>
      <View style={[styles.keggieColumn, compact && styles.compactKeggieColumn]}>
        <View style={[styles.keggieBubble, !compact && !theme.prideColors && styles.lowerKeggieBubble, { backgroundColor: bubbleSurface, borderColor: bubbleBorder }]}>
          <Text style={[styles.fact, compact && styles.compactFact, { color: bubbleText }]}>{compact ? "I'm Keggie! Tap Pip-Pip for the glossary." : "I'm Keggie! Tap Pip-Pip the pint for the glossary."}</Text>
          <View style={[styles.keggieTail, { backgroundColor: bubbleSurface, borderColor: bubbleBorder }]} />
        </View>
      </View>
      {compact && <View style={styles.compactMascotRow}>{pipMascot}</View>}
      <View style={styles.muggsyColumn}>
        <View style={[styles.muggsyBubble, !compact && !theme.prideColors && styles.lowerMuggsyBubble, compact && styles.compactMuggsyBubble, compact && (theme.prideColors ? styles.compactPrideMuggsyBubble : styles.compactLowerMuggsyBubble), { backgroundColor: bubbleSurface, borderColor: bubbleBorder }]}>
          <Text style={[styles.fact, compact && styles.compactFact, { color: bubbleText }]}>I&apos;m Muggsy! Use the arrows to scroll through beer and brewing facts.</Text>
          <View style={[styles.muggsyTail, { backgroundColor: bubbleSurface, borderColor: bubbleBorder }]} />
        </View>
      </View>
    </View>
  );

  const companionScene = (
    <View key="companions" style={(compact || !theme.prideColors) && styles.companionsBelow}>
      {!compact && companionDialogue}
      <View pointerEvents="none" accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden
        style={[styles.animalScene, theme.prideColors ? styles.prideAnimalScene : styles.groundAnimalScene, compact && styles.compactAnimalScene]}>
        <View style={[styles.treeScene, !theme.prideColors && styles.shiftedTreeScene, compact && styles.compactTreeScene]}>
          {!theme.prideColors && (
            <View style={[styles.groundShadow, styles.treeShadow]} />
          )}
          <MaterialCommunityIcons name="tree" size={78} color={theme.scenery.tree} style={styles.catTree} accessible={false} />
          <View style={[styles.treeTrunk, { backgroundColor: theme.scenery.wood }]} />
          <View style={[styles.treeBranch, { backgroundColor: theme.scenery.wood }]} />
          <Ionicons name="leaf" size={10} color={theme.scenery.leaf} style={styles.treeLeafLeft} />
          <Ionicons name="leaf" size={9} color={theme.scenery.leafHighlight} style={styles.treeLeafMiddle} />
          <Ionicons name="leaf" size={10} color={theme.scenery.leaf} style={styles.treeLeafRight} />
          <View style={styles.cat}>
            <KeggieHops theme={theme} />
          </View>
        </View>
        {!theme.prideColors && <View style={[styles.groundShadow, styles.dogShadow, styles.raisedDogShadow]} />}
        <View style={[styles.dogFence, theme.prideColors ? styles.prideDogFence : styles.raisedDogFence, compact && theme.prideColors && styles.compactPrideDogFence]}>
          <View style={[styles.fenceGround, { backgroundColor: theme.mascotGround }]} />
          <View style={[styles.fenceRail, styles.fenceUpperRail, { backgroundColor: theme.scenery.rail }]} />
          <View style={[styles.fenceRail, styles.fenceLowerRail, { backgroundColor: theme.scenery.rail }]} />
          <View style={styles.fencePosts}>
            {[0, 1, 2, 3].map((post) => <View key={post} style={[styles.fencePost, { backgroundColor: theme.scenery.post }]} />)}
          </View>
        </View>
        <View style={[styles.dog, theme.prideColors ? styles.prideDog : styles.raisedDog, compact && theme.prideColors && styles.compactPrideDog]}>
          <View style={[styles.dogTail, { backgroundColor: theme.raspberryPale }]} />
          <View style={styles.dogLegs}>
            {[0, 1].map((leg) => <View key={leg} style={[styles.dogLeg, { backgroundColor: theme.raspberryPale }]} />)}
          </View>
          <MaterialCommunityIcons name="keg" size={46} color={theme.raspberryPale} style={styles.dogKeg} accessible={false} />
          <MaterialCommunityIcons name="glass-mug-variant" size={32} color={theme.raspberryPale} style={styles.dogHead} accessible={false} />
          <View style={[styles.dogEye, { backgroundColor: theme.mascotOutline ?? theme.text }]} />
          {theme.prideColors && <View style={styles.dogCollar}>{theme.prideColors.map((color) => <View key={color} style={{ flex: 1, backgroundColor: color }} />)}</View>}
        </View>
      </View>
    </View>
  );

  const factScene = (
    <View key={theme.prideColors ? 'pride-fact' : 'ground-fact'} onLayout={({ nativeEvent }) => setHorizonY(nativeEvent.layout.y + nativeEvent.layout.height + (compact ? 4 : -8))}>
      <View style={[styles.bubble, compact && styles.compactBubble, { backgroundColor: bubbleSurface, borderColor: bubbleBorder }]}>
        <PrideAccent theme={theme} backgroundColor={bubbleSurface} borderRadius={12} />
        <View style={[styles.bubbleTail, { backgroundColor: bubbleSurface, borderColor: bubbleBorder }]} />
        <FactWindow key={`${width}:${fontScale}:${compact}`} compact={compact} bubbleText={bubbleText} progress={progress} direction={direction} index={index} responder={responder} />
      </View>
      {compact ? companionDialogue : <View style={styles.mascotRow}>{pipMascot}</View>}
    </View>
  );

  return (
    <View onLayout={({ nativeEvent }) => setEnvironmentHeight(nativeEvent.layout.height)}
      style={[styles.card, compact && styles.compactCard, theme.prideColors && styles.prideCard, theme.prideColors && compact && styles.compactPrideCard, { backgroundColor: theme.surface, borderColor: theme.prideColors ? theme.border : (theme.factBubbleBorder ?? theme.raspberryPale) }]}>
      <PrideAccent theme={theme} backgroundColor={theme.surface} borderRadius={14} />
      <View pointerEvents="none" style={[styles.environment, theme.prideColors && styles.prideEnvironment]}>
        <PipBackdrop theme={theme} compact={compact} height={environmentHeight} groundHeight="28%" iconStyle={styles.environmentIcon} flipPrideSky showGround={!theme.prideColors} />
        {!theme.prideColors && horizonY !== null && (
          <View accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden
            style={[styles.distantGround, { top: horizonY, backgroundColor: theme.mascotGround }]}>
            {grassPositions.map((position, index) => (
              <View key={position.top} style={[styles.grassTuft, position]}>
                {index % 4 === 1 || index % 4 === 3 || (theme.scenery.extraHops && index % 4 === 2) ? (
                  <MaterialCommunityIcons name={index % 4 === 1 ? 'barley' : 'hops'} size={14} color="#17191C" />
                ) : (
                  <>
                    <View style={[styles.grassBlade, styles.grassBladeShort]} />
                    <View style={[styles.grassBlade, styles.grassBladeTall]} />
                    <View style={[styles.grassBlade, styles.grassBladeMedium]} />
                  </>
                )}
              </View>
            ))}
          </View>
        )}
      </View>
      <View style={[styles.heading, compact && styles.compactHeading, { backgroundColor: theme.surface }]}>
        <Text style={[styles.title, { color: theme.greenLight }]}>
          Brewery Banter with Pip-Pip
        </Text>
      </View>
      {theme.prideColors && !compact ? [companionScene, factScene] : [factScene, companionScene]}
      <View style={[styles.controls, compact && styles.compactControls]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Previous beer fact"
          onPress={() => browse(-1)}
          style={({ pressed }) => [styles.control, pressed && styles.pressed]}
        >
          <View style={[styles.controlCircle, { borderWidth: theme.prideColors ? 0 : 1.5, borderColor: theme.text, backgroundColor: theme.primaryButton }]}>
            <PrideAccent theme={theme} backgroundColor={theme.primaryButton} circular />
            <Ionicons name="chevron-back" size={14} color="#FFFFFF" />
          </View>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={paused ? 'Play beer facts' : 'Pause beer facts'}
          accessibilityHint={paused ? 'Start automatic fact rotation' : 'Stop automatic fact rotation'}
          onPress={() => setPaused((current) => !current)}
          style={({ pressed }) => [styles.control, pressed && styles.pressed]}
        >
          <View style={[styles.controlCircle, { borderWidth: theme.prideColors ? 0 : 1.5, borderColor: theme.text, backgroundColor: theme.secondaryButton }]}>
            <PrideAccent theme={theme} backgroundColor={theme.secondaryButton} circular />
            <Ionicons name={paused ? 'play' : 'pause'} size={18} color="#FFFFFF" />
          </View>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Next beer fact"
          onPress={() => browse(1)}
          style={({ pressed }) => [styles.control, pressed && styles.pressed]}
        >
          <View style={[styles.controlCircle, { borderWidth: theme.prideColors ? 0 : 1.5, borderColor: theme.text, backgroundColor: theme.primaryButton }]}>
            <PrideAccent theme={theme} backgroundColor={theme.primaryButton} circular />
            <Ionicons name="chevron-forward" size={14} color="#FFFFFF" />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 8,
    marginBottom: 12,
  },
  environment: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, overflow: 'hidden', borderRadius: 13 },
  prideEnvironment: { top: 3, bottom: 3, left: 3, right: 3, borderRadius: 10 },
  distantGround: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  grassTuft: { position: 'absolute', flexDirection: 'row', alignItems: 'flex-end', gap: 2, opacity: 0.2 },
  grassBlade: { width: 3, backgroundColor: '#17191C' },
  grassBladeShort: { height: 4 },
  grassBladeMedium: { height: 6 },
  grassBladeTall: { height: 9 },
  heading: { alignSelf: 'center', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, marginBottom: 4 },
  environmentIcon: { top: 8, right: 8 },
  title: { fontSize: 12, fontWeight: '700', textAlign: 'center', marginBottom: 2 },
  compactCard: { paddingTop: 2, paddingBottom: 4, marginBottom: 2 },
  compactHeading: { paddingVertical: 1, marginBottom: 2 },
  prideCard: { paddingTop: 16 },
  compactPrideCard: { paddingTop: 2 },
  companionsBelow: { marginTop: 8 },
  dialogueRow: { flexDirection: 'row', alignItems: 'stretch', gap: 8 },
  prideDialogueRow: { marginTop: 28 },
  compactDialogueRow: { marginTop: 16, alignItems: 'flex-end', gap: 6 },
  keggieColumn: { width: '40%', alignItems: 'center' },
  compactKeggieColumn: { width: 'auto', flex: 1, minWidth: 0 },
  keggieBubble: { width: '100%', maxWidth: 150, borderWidth: 1, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  lowerKeggieBubble: { transform: [{ translateX: 5 }, { translateY: 12 }] },
  keggieTail: { position: 'absolute', left: '50%', marginLeft: -4, bottom: -5, width: 8, height: 8, borderRightWidth: 1, borderBottomWidth: 1, transform: [{ rotate: '45deg' }] },
  muggsyColumn: { flex: 1, minWidth: 0, alignItems: 'flex-end' },
  muggsyBubble: { alignSelf: 'flex-end', marginTop: 4, borderWidth: 1, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  lowerMuggsyBubble: { width: '100%', maxWidth: 110, marginTop: 46 },
  compactMuggsyBubble: { width: '100%', marginTop: 0 },
  compactLowerMuggsyBubble: { transform: [{ translateY: 18 }] },
  compactPrideMuggsyBubble: { transform: [{ translateY: -10 }] },
  muggsyTail: { position: 'absolute', left: '35%', bottom: -5, width: 8, height: 8, borderRightWidth: 1, borderBottomWidth: 1, transform: [{ rotate: '45deg' }] },
  animalScene: { height: 120, marginTop: 8 },
  groundAnimalScene: { height: 132 },
  prideAnimalScene: { marginTop: 48 },
  compactAnimalScene: { height: 108, marginTop: 0 },
  treeScene: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 },
  shiftedTreeScene: { left: '5%', right: '-5%' },
  compactTreeScene: { transform: [{ translateY: 18 }] },
  mascotRow: { alignItems: 'center', marginTop: 8 },
  compactMascotRow: { width: 64, alignItems: 'center' },
  sceneButton: { width: '100%' },
  raisedPip: { transform: [{ translateY: -5 }] },
  compactRaisedPip: { transform: [{ translateY: 7 }] },
  groundShadow: { position: 'absolute', height: 6, borderRadius: 6, backgroundColor: '#17191C', opacity: 0.13 },
  treeShadow: { left: '20%', marginLeft: -19, bottom: 3, width: 38 },
  dogShadow: { right: 12, bottom: 5, width: 52 },
  raisedDogShadow: { bottom: 17 },
  pipShadow: { left: '50%', marginLeft: -18, bottom: 0, width: 36 },
  compactPipShadow: { bottom: -7 },
  catTree: { position: 'absolute', left: '20%', marginLeft: -39, bottom: 4 },
  treeTrunk: { position: 'absolute', left: '20%', marginLeft: -3, bottom: 7, width: 6, height: 27 },
  treeBranch: { position: 'absolute', left: '20%', marginLeft: -8, bottom: 28, width: 4, height: 13, transform: [{ rotate: '-45deg' }] },
  treeLeafLeft: { position: 'absolute', left: '20%', marginLeft: -23, bottom: 39, transform: [{ rotate: '-35deg' }] },
  treeLeafMiddle: { position: 'absolute', left: '20%', marginLeft: -5, bottom: 51 },
  treeLeafRight: { position: 'absolute', left: '20%', marginLeft: 13, bottom: 35, transform: [{ rotate: '35deg' }] },
  cat: { position: 'absolute', left: '20%', marginLeft: -27, bottom: 70, width: 54, height: 56 },
  dogFence: { position: 'absolute', right: 0, bottom: 7, width: 88, height: 34 },
  raisedDogFence: { bottom: 19 },
  prideDogFence: { bottom: 55 },
  compactPrideDogFence: { bottom: 67 },
  fenceGround: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 5, borderRadius: 3 },
  fenceRail: { position: 'absolute', left: 0, right: 0, height: 4, borderRadius: 2 },
  fenceUpperRail: { top: 9 },
  fenceLowerRail: { bottom: 5 },
  fencePosts: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between' },
  fencePost: { width: 5, height: 34, borderRadius: 2 },
  dog: { position: 'absolute', right: 0, bottom: 9, width: 76, height: 53, transform: [{ scaleX: -1 }] },
  raisedDog: { bottom: 21 },
  prideDog: { bottom: 57 },
  compactPrideDog: { bottom: 69 },
  dogTail: { position: 'absolute', left: -5, top: 23, width: 19, height: 3, borderRadius: 2 },
  dogLegs: { position: 'absolute', left: 12, bottom: 0, width: 32, flexDirection: 'row', justifyContent: 'space-between' },
  dogLeg: { width: 3, height: 11, borderRadius: 2 },
  dogKeg: { position: 'absolute', left: 9, top: 5, transform: [{ rotate: '90deg' }] },
  dogHead: { position: 'absolute', right: 2, top: 1, transform: [{ rotate: '45deg' }] },
  dogEye: { position: 'absolute', right: 12, top: 7, width: 3, height: 3, borderRadius: 2 },
  dogCollar: { position: 'absolute', right: 23, top: 21, width: 4, height: 12, overflow: 'hidden', borderRadius: 2 },
  compactBubble: { marginTop: 10, paddingHorizontal: 6, paddingVertical: 6 },
  compactFactWindow: { minHeight: 16 },
  compactFact: { lineHeight: 16 },
  bubble: { minWidth: 0, borderWidth: 1, borderRadius: 12, padding: 8 },
  bubbleTail: { position: 'absolute', left: '50%', marginLeft: -6, bottom: -6, width: 12, height: 12, borderRightWidth: 1, borderBottomWidth: 1, transform: [{ rotate: '45deg' }] },
  factWindow: { overflow: 'hidden', minHeight: 72, justifyContent: 'center' },
  factMeasurements: { position: 'absolute', top: 0, left: 0, right: 0, opacity: 0 },
  measuringFact: { position: 'absolute', left: 0, right: 0, top: 0 },
  fact: { fontSize: 13, fontWeight: '500', lineHeight: 18, textAlign: 'center' },
  controls: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 },
  compactControls: { marginTop: -4 },
  control: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlCircle: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.75 },
});
