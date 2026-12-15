import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme as defaultTheme } from '../theme';
import { PrideAccent } from './PrideAccent';

export function BreweryCard({ brewery, onViewDetails, theme = defaultTheme, compact = false, height }) {
  const address = [brewery.address_1, brewery.city, brewery.state_province]
    .filter(Boolean)
    .join(', ');

  return (
    <View style={[styles.card, compact && styles.compactCard, { backgroundColor: theme.surface, borderColor: theme.cardBorder ?? theme.border }, height && { height }]}>
      <PrideAccent theme={theme} backgroundColor={theme.surface} borderRadius={12} />
      <View style={[styles.typeBadge, { backgroundColor: theme.surfaceAlt }]}>
        <PrideAccent theme={theme} backgroundColor={theme.surfaceAlt} borderRadius={20} />
        <Ionicons name="beer-outline" size={15} color={theme.cardBadgeText ?? theme.greenLight} />
        <Text numberOfLines={1} style={[styles.typeText, { color: theme.cardBadgeText ?? theme.greenLight }]}>
          {brewery.brewery_type || 'Brewery'}
        </Text>
      </View>
      <Text numberOfLines={2} style={[styles.name, compact && styles.compactName, { color: theme.brand }]}>{brewery.name}</Text>
      <Text numberOfLines={2} style={[styles.address, compact && styles.compactAddress, { color: theme.text }]}>{address || 'Address unavailable'}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View details for ${brewery.name}`}
        onPress={() => onViewDetails(brewery)}
        style={({ pressed }) => [
          styles.button,
          compact && styles.compactButton,
          { backgroundColor: theme.primaryButton },
          pressed && styles.buttonPressed,
        ]}
      >
        <PrideAccent theme={theme} backgroundColor={theme.primaryButton} />
        <Text style={styles.buttonText}>View Details</Text>
        <Ionicons name="eye-outline" size={20} color="#FFFFFF" accessible={false} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  compactCard: { minHeight: 190, padding: 14 },
  compactName: { fontSize: 20, lineHeight: 26, marginTop: 10 },
  compactAddress: { fontSize: 14, lineHeight: 20, marginTop: 6 },
  compactButton: { minHeight: 44 },
  card: {
    minHeight: 270,
    borderWidth: 1,
    borderColor: defaultTheme.border,
    borderRadius: 12,
    backgroundColor: defaultTheme.surface,
    padding: 14,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: defaultTheme.surfaceAlt,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    maxWidth: '100%',
  },
  typeText: {
    color: defaultTheme.greenLight,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'capitalize',
    flexShrink: 1,
  },
  name: {
    color: defaultTheme.brand,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
    marginTop: 18,
  },
  address: {
    color: defaultTheme.text,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 12,
  },
  button: {
    minHeight: 52,
    marginTop: 'auto',
    borderRadius: 8,
    backgroundColor: defaultTheme.green,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
