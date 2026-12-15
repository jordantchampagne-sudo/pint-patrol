import { Image, StyleSheet, View } from 'react-native';
import { flagAspectRatio } from '../theme';

const flags = {
  lesbian: { label: 'Sunset lesbian', colors: ['#D52D00', '#FF9A56', '#FFFFFF', '#D362A4', '#A30262'] },
  trans: { label: 'Trans', colors: ['#5BCEFA', '#F5A9B8', '#FFFFFF', '#F5A9B8', '#5BCEFA'] },
  pansexual: { label: 'Pansexual', colors: ['#FF218C', '#FFD800', '#21B1FF'] },
  progress: { label: 'Progress', colors: null },
  bisexual: { label: 'Bisexual', colors: ['#D60270', '#9B4F96', '#0038A8'], weights: [2, 1, 2] },
  nonbinary: { label: 'Nonbinary', colors: ['#FFF430', '#FFFFFF', '#9C59D1', '#2D2D2D'] },
  rainbow: { label: 'Rainbow', colors: null },
  philadelphia: { label: 'Philadelphia', colors: ['#000000', '#784F17', '#E40303', '#FF8C00', '#FFED00', '#008026', '#24408E', '#732982'] },
  asexual: { label: 'Asexual', colors: ['#000000', '#A3A3A3', '#FFFFFF', '#800080'] },
  aromantic: { label: 'Aromantic', colors: ['#3DA542', '#A7D379', '#FFFFFF', '#A9A9A9', '#000000'] },
  agender: { label: 'Agender', colors: ['#000000', '#B9B9B9', '#FFFFFF', '#B8F483', '#FFFFFF', '#B9B9B9', '#000000'] },
  genderqueer: { label: 'Genderqueer', colors: ['#B57EDC', '#FFFFFF', '#4A8123'] },
  genderfluid: { label: 'Genderfluid', colors: ['#FF75A2', '#FFFFFF', '#BE18D6', '#000000', '#333EBD'] },
  intersex: { label: 'Intersex', colors: ['#FFD800'] },
  omnisexual: { label: 'Omnisexual', colors: ['#FFB0DB', '#FC5BA8', '#261846', '#645DCE', '#4C9CEA'] },
  polysexual: { label: 'Polysexual', colors: ['#F61CB9', '#07D569', '#1C92F6'] },
  abrosexual: { label: 'Abrosexual', colors: ['#76CA90', '#AFE3BA', '#FFFFFF', '#E8ADC1', '#DB3D76'] },
  neutrois: { label: 'Neutrois', colors: ['#FFFFFF', '#1EAD00', '#000000'] },
  androgyne: { label: 'Androgyne', colors: ['#FE007F', '#9832FF', '#00B7E8'], vertical: true },
  demisexual: { label: 'Demisexual', colors: ['#FFFFFF', '#800080', '#A3A3A3'], weights: [3, 1, 3], triangle: true },
  demiromantic: { label: 'Demiromantic', colors: ['#FFFFFF', '#3DA542', '#A3A3A3'], weights: [3, 1, 3], triangle: true },
  aroace: { label: 'Aroace', colors: ['#E28C00', '#ECCD00', '#FFFFFF', '#62AEDC', '#203856'] },
  bigender: { label: 'Bigender', colors: ['#C479A2', '#EDA5CD', '#D7BEE6', '#FFFFFF', '#D7BEE6', '#9AC7E8', '#6D82D1'] },
  twoSpirit: { label: 'Two-Spirit', colors: null },
  demigender: { label: 'Demigender', colors: ['#7F7F7F', '#C4C4C4', '#FCF4A4', '#FFFFFF', '#FCF4A4', '#C4C4C4', '#7F7F7F'] },
};

export const prideFlagTypes = ['lesbian', 'trans', 'pansexual', 'progress', 'bisexual', 'nonbinary'];
export const allPrideFlagTypes = Object.keys(flags);

export function PrideChevron({ colors, height, width }) {
  const step = height * 0.07;
  return (
    <View style={{ position: 'absolute', left: 0, top: 0, width, height }} accessible={false}>
      {colors.map((color, index) => (
        <View
          key={color}
          style={{
            position: 'absolute',
            left: 0,
            top: index * step,
            borderTopWidth: height / 2 - index * step,
            borderBottomWidth: height / 2 - index * step,
            borderLeftWidth: width * (1 - index * 0.14),
            borderTopColor: 'transparent',
            borderBottomColor: 'transparent',
            borderLeftColor: color,
          }}
        />
      ))}
    </View>
  );
}

export function PrideFlag({ type, theme, compact = false, mini = false }) {
  const flag = flags[type];
  const colors = flag.colors ?? theme.prideColors;
  const height = mini ? 10 : compact ? 12 : 18;
  return (
    <View
      style={[styles.flag, compact && styles.compactFlag, mini && styles.miniFlag, flag.vertical && styles.verticalFlag]}
      accessibilityRole="image"
      accessibilityLabel={`${flag.label} Pride flag`}
    >
      {type === 'twoSpirit' ? (
        <Image source={require('../../assets/flags/two-spirit.png')} style={styles.image} resizeMode="stretch" />
      ) : colors.map((color, index) => (
        <View key={index} style={{ flex: flag.weights?.[index] ?? 1, backgroundColor: color }} />
      ))}
      {type === 'progress' && (
        <PrideChevron colors={theme.mascotPrideChevron} height={height} width={height * 0.65} />
      )}
      {flag.triangle && (
        <View style={{
          position: 'absolute', left: 0, top: 0,
          borderTopWidth: height / 2, borderBottomWidth: height / 2,
          borderLeftWidth: height, borderTopColor: 'transparent',
          borderBottomColor: 'transparent', borderLeftColor: '#000000',
        }} />
      )}
      {type === 'intersex' && (
        <View style={{
          position: 'absolute', left: '50%', top: '50%',
          width: height * 0.65, height: height * 0.65,
          marginLeft: -height * 0.325, marginTop: -height * 0.325,
          borderRadius: 999, borderWidth: height * 0.1, borderColor: '#7902AA',
        }} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flag: { aspectRatio: flagAspectRatio, height: 20, borderWidth: 1, borderColor: '#FFF6FF', borderRadius: 2, overflow: 'hidden' },
  compactFlag: { height: 14 },
  miniFlag: { height: 12 },
  image: { width: '100%', height: '100%' },
  verticalFlag: { flexDirection: 'row' },
});
