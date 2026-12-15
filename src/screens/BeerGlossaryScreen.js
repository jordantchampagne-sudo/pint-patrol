import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { beerGlossary } from '../data/beerGlossary';
import { BackBar } from '../components/BackBar';
import { PrideAccent } from '../components/PrideAccent';
import { PipScene } from '../components/PipScene';

export function BeerGlossaryScreen({ navigation, theme }) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const compact = width < 600 && height - insets.top - insets.bottom < 850;
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <PrideAccent theme={theme} backgroundColor={theme.background} borderRadius={0} />
      <BackBar onBack={() => navigation.goBack()} theme={theme} showFlags compact={compact} fullWidth>
        {theme.prideColors && (
          <View style={styles.portalPreview}>
            <PipScene
              theme={theme}
              compact
              symbolPosition="bottom"
              accessibilityLabel="Progress Pride portal with Pip-Pip"
            />
          </View>
        )}
      </BackBar>
      <FlatList
        data={beerGlossary}
        keyExtractor={(item) => item.term}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={[styles.header, theme.prideColors && [styles.prideHeader, { backgroundColor: theme.surface }]]}>
            <PrideAccent theme={theme} backgroundColor={theme.surface} borderRadius={12} />
            <Text accessibilityRole="header" style={[styles.title, { color: theme.brand }]}>
              Beer Glossary
            </Text>
            <Text style={[styles.intro, { color: theme.textMuted }]}>
              Beer terms with Pip-Pip
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.entry, { backgroundColor: theme.surface, borderColor: theme.factBubbleBorder ?? theme.border, borderLeftColor: theme.raspberryPale }]}>
            <Text accessibilityRole="header" style={[styles.term, { color: theme.greenLight }]}>
              {item.term}
            </Text>
            <Text style={[styles.definition, { color: theme.text }]}>{item.definition}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  portalPreview: { flex: 1, minWidth: 0 },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 22 },
  header: { marginBottom: 18 },
  prideHeader: { padding: 14, borderRadius: 12 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 8 },
  intro: { fontSize: 14, lineHeight: 20 },
  entry: { padding: 14, borderRadius: 12, borderWidth: 1, borderLeftWidth: 3, marginBottom: 10 },
  term: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  definition: { fontSize: 14, lineHeight: 21 },
});
