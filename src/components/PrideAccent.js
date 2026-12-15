import { StyleSheet, View } from 'react-native';

export function PrideAccent({ theme, backgroundColor, circular = false, borderRadius = 8, muted = false }) {
  if (!theme.prideColors) return null;
  const radius = circular ? 999 : borderRadius;
  return (
    <View
      style={[styles.frame, { borderRadius: radius }]}
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <View style={[styles.colors, muted && styles.muted]}>
        {theme.prideColors.map((color) => (
          <View key={color} style={{ flex: 1, backgroundColor: color }} />
        ))}
      </View>
      <View style={[styles.center, { borderRadius: circular ? 999 : Math.max(0, radius - 3), backgroundColor }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, overflow: 'hidden' },
  colors: { flex: 1, flexDirection: 'row' },
  center: { position: 'absolute', left: 3, right: 3, top: 3, bottom: 3 },
  muted: { opacity: 0.45 },
});
