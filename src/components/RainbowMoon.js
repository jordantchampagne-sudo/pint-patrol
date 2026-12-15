import { View } from 'react-native';

const colors = ['#E40303', '#FF8C00', '#FFED00', '#008026', '#24408E', '#732982'];

export function RainbowMoon({ size = 15 }) {
  return (
    <View
      accessible={false}
      style={{ width: size, height: size, flexShrink: 0, borderRadius: size / 2, overflow: 'hidden', backgroundColor: '#201729' }}
    >
      {colors.map((color) => <View key={color} style={{ flex: 1, backgroundColor: color }} />)}
      <View style={{
        position: 'absolute',
        width: size * 0.85,
        height: size * 0.85,
        borderRadius: size,
        left: size * 0.35,
        top: -size * 0.06,
        backgroundColor: '#201729',
      }} />
    </View>
  );
}
