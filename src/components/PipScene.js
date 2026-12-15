import { Ionicons } from '@expo/vector-icons';
import { Animated, StyleSheet, View } from 'react-native';
import { PrideAccent } from './PrideAccent';
import { PrideChevron } from './PrideFlag';
import { RainbowMoon } from './RainbowMoon';

const speakerPoses = {
  welcome: { left: 65, right: -65, leftX: 0, rightX: 0, y: -3 },
  point: { left: 35, right: 0, leftX: 0, rightX: 2, y: -2 },
  emphasis: { left: 80, right: -80, leftX: 2, rightX: -2, y: -5 },
};

export function PipBackdrop({ theme, compact = false, height = compact ? 56 : 70, groundHeight = 8, symbolPosition = 'top', iconStyle, flipPrideSky = false, showGround = true }) {
  const symbolStyle = [styles.skyIcon, symbolPosition === 'bottom' ? styles.bottomSymbol : styles.topSymbol, iconStyle];
  return (
    <View pointerEvents="none" aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
      style={[StyleSheet.absoluteFill, { backgroundColor: theme.mascotSky }]}>
      {theme.prideColors && <View style={[styles.prideSky, flipPrideSky && styles.flippedPrideSky]}>
        {theme.prideColors.map((color) => <View key={color} style={{ flex: 1, backgroundColor: color }} />)}
        <PrideChevron colors={theme.mascotPrideChevron} height={height} width={36} />
      </View>}
      {showGround && <View style={[styles.ground, { height: groundHeight, backgroundColor: theme.mascotGround }]}>
        {theme.mascotTransColors?.map((color, index) => <View key={index} style={{ flex: 1, backgroundColor: color }} />)}
      </View>}
      {theme.mascotSkyIcon === 'rainbow-moon' ? (
        <View style={symbolStyle}>
          <RainbowMoon size={compact ? 22 : 26} />
        </View>
      ) : <Ionicons name={theme.mascotSkyIcon} size={compact ? 18 : 22} color={theme.mascotSkyIconColor} style={symbolStyle} accessible={false} />}
    </View>
  );
}

export function PipScene({ theme, compact = false, symbolPosition = 'top', showBackdrop = true, showPortal = true, armPose = 'resting', gestureProgress, speakerPose = 'welcome', accessibilityLabel }) {
  const outline = theme.mascotOutline ?? theme.raspberryPale;
  const portal = showPortal && theme.prideColors;
  const pose = speakerPoses[speakerPose];
  const leftGestureStyle = gestureProgress && {
    transform: [
      { rotate: gestureProgress.interpolate({ inputRange: [0, 1], outputRange: ['25deg', `${pose.left}deg`] }) },
      { translateX: gestureProgress.interpolate({ inputRange: [0, 1], outputRange: [0, pose.leftX] }) },
      { translateY: gestureProgress.interpolate({ inputRange: [0, 1], outputRange: [0, pose.y] }) },
    ],
  };
  const rightGestureStyle = gestureProgress && {
    transform: [
      { rotate: gestureProgress.interpolate({ inputRange: [0, 1], outputRange: ['-25deg', `${pose.right}deg`] }) },
      { translateX: gestureProgress.interpolate({ inputRange: [0, 1], outputRange: [0, pose.rightX] }) },
      { translateY: gestureProgress.interpolate({ inputRange: [0, 1], outputRange: [0, pose.y] }) },
    ],
  };

  return (
    <View
      style={[styles.scene, compact && styles.compactScene, !showBackdrop && !showPortal && styles.unclippedScene, { backgroundColor: showBackdrop ? theme.mascotSky : 'transparent' }]}
      accessible={Boolean(accessibilityLabel)}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
    >
      {showBackdrop && <PipBackdrop theme={theme} compact={compact} symbolPosition={symbolPosition} />}
      <View style={[
        styles.artworkFrame,
        portal && styles.prideArtworkFrame,
        portal && compact && styles.compactPrideArtworkFrame,
        portal && { backgroundColor: outline, borderColor: outline },
      ]}>
        {portal && <PrideAccent theme={theme} backgroundColor={outline} circular />}
        {portal && (
          <>
            <View style={styles.portalGlow} accessible={false} />
            <View style={styles.portalInner} accessible={false} />
            <Ionicons name="sparkles" size={8} color="#FFF6FF" style={styles.portalSparkLeft} accessible={false} />
            <Ionicons name="sparkles" size={8} color="#FFF6FF" style={styles.portalSparkRight} accessible={false} />
          </>
        )}
        <View style={[styles.mascotArtwork, compact && styles.compactArtwork]}>
          <Animated.View style={[styles.arm, styles.leftArm, armPose === 'holding' && styles.holdingLeftArm, armPose === 'extended' && styles.extendedLeftArm, { backgroundColor: theme.raspberryPale }, theme.mascotOutline && { borderWidth: 1, borderColor: outline }, leftGestureStyle]} />
          <Animated.View style={[styles.arm, styles.rightArm, armPose === 'holding' && styles.holdingRightArm, armPose === 'extended' && styles.extendedRightArm, { backgroundColor: theme.raspberryPale }, theme.mascotOutline && { borderWidth: 1, borderColor: outline }, rightGestureStyle]} />
          <View style={styles.pintShape}>
            <View style={[styles.pint, { borderColor: outline }]}>
              <View style={styles.eyes}>
                <View style={styles.eye} />
                <View style={styles.eye} />
              </View>
              <View style={styles.smile} />
            </View>
            <View style={styles.foam}>
              <View style={[styles.foamBubble, styles.foamLeft, { borderColor: outline }, theme.mascotOutline && styles.strongOutline]} />
              <View style={[styles.foamBubble, styles.foamMiddle, { borderColor: outline }, theme.mascotOutline && styles.strongOutline]} />
              <View style={[styles.foamBubble, styles.foamRight, { borderColor: outline }, theme.mascotOutline && styles.strongOutline]} />
              <View style={[styles.foamBase, { borderColor: outline }, theme.mascotOutline && styles.strongOutline]} />
            </View>
          </View>
          <View style={styles.legs}>
            {[0, 1].map((leg) => (
              <View key={leg} style={[styles.leg, { backgroundColor: theme.raspberryPale }, theme.mascotOutline && { borderWidth: 1, borderColor: outline }]}>
                <View style={[styles.foot, { backgroundColor: theme.raspberryPale, borderColor: outline }, theme.mascotOutline && styles.strongOutline]} />
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: { width: '100%', height: 70, borderRadius: 8, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  compactScene: { height: 56 },
  unclippedScene: { overflow: 'visible', borderRadius: 0 },
  ground: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 8 },
  prideSky: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 },
  flippedPrideSky: { transform: [{ scaleY: -1 }] },
  skyIcon: { position: 'absolute', right: 12 },
  topSymbol: { top: 6 },
  bottomSymbol: { bottom: 10 },
  mascotArtwork: { width: 44, height: 70, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  compactArtwork: { transform: [{ scale: 0.8 }] },
  artworkFrame: { alignItems: 'center', justifyContent: 'center' },
  prideArtworkFrame: { width: 76, height: 70, borderRadius: 999, borderWidth: 2 },
  compactPrideArtworkFrame: { width: 64, height: 56 },
  portalGlow: { position: 'absolute', left: 3, right: 3, top: 3, bottom: 3, borderRadius: 999, borderWidth: 1, borderColor: '#5BCEFA' },
  portalInner: { position: 'absolute', left: 8, right: 8, top: 6, bottom: 6, borderRadius: 999, borderWidth: 1, borderColor: '#F5A9B8' },
  portalSparkLeft: { position: 'absolute', left: 6, top: 16 },
  portalSparkRight: { position: 'absolute', right: 6, bottom: 12 },
  strongOutline: { borderWidth: 2 },
  pintShape: { width: 32, height: 56 },
  pint: {
    position: 'absolute', top: 14, width: 32, height: 42, backgroundColor: '#D9A441',
    borderWidth: 2, borderTopLeftRadius: 3, borderTopRightRadius: 3,
    borderBottomLeftRadius: 10, borderBottomRightRadius: 10, alignItems: 'center',
  },
  foam: { position: 'absolute', top: 0, left: -4, width: 36, height: 22 },
  foamBase: {
    position: 'absolute', top: 10, width: 36, height: 12, borderRadius: 6,
    backgroundColor: '#FFF9EF', borderWidth: 1, borderTopWidth: 0,
  },
  foamBubble: { position: 'absolute', backgroundColor: '#FFF9EF', borderRadius: 9, borderWidth: 1 },
  foamLeft: { width: 12, height: 12, left: 2, top: 4 },
  foamMiddle: { width: 16, height: 16, left: 10, top: 0 },
  foamRight: { width: 12, height: 12, right: 1, top: 5 },
  eyes: { flexDirection: 'row', gap: 8, marginTop: 12 },
  eye: { width: 4, height: 6, borderRadius: 3, backgroundColor: '#36271D' },
  smile: { width: 14, height: 7, borderBottomWidth: 2, borderRadius: 8, marginTop: 2, borderColor: '#36271D' },
  arm: { position: 'absolute', width: 10, height: 3, top: 32, borderRadius: 2 },
  leftArm: { left: 0, transform: [{ rotate: '25deg' }] },
  rightArm: { right: 0, transform: [{ rotate: '-25deg' }] },
  holdingLeftArm: { left: -3, width: 13, height: 4 },
  holdingRightArm: { right: -3, width: 13, height: 4 },
  extendedLeftArm: { left: -6, width: 16, height: 4 },
  extendedRightArm: { right: -6, width: 16, height: 4 },
  legs: { flexDirection: 'row', gap: 12 },
  leg: { width: 3, height: 7 },
  foot: { position: 'absolute', bottom: -2, left: -3, width: 10, height: 5, borderRadius: 3, borderWidth: 1 },
});
