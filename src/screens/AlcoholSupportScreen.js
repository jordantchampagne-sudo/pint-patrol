import { useState } from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackBar } from '../components/BackBar';
import {
  internationalAlcoholResources,
  nationalAlcoholResources,
  supportCountries,
  supportResourcesReviewedOn,
} from '../data/alcoholSupport';

const neutralLight = {
  background: '#F4F5F6',
  surface: '#FFFFFF',
  text: '#202A2E',
  muted: '#536167',
  border: '#B4BCC1',
  link: '#005FCC',
};
const neutralDark = {
  background: '#17191C',
  surface: '#23272B',
  text: '#F7F4F5',
  muted: '#B9BDC1',
  border: '#70777E',
  link: '#8AB4F8',
};

export function AlcoholSupportScreen({ navigation, route, themeMode }) {
  const country = supportCountries.includes(route.params?.country) ? route.params.country : '';
  const [linkError, setLinkError] = useState('');
  const [detailsOpen, setDetailsOpen] = useState(false);
  const colors = themeMode === 'dark' || themeMode === 'magic' ? neutralDark : neutralLight;
  const nationalResources = nationalAlcoholResources[country] ?? [];

  async function openResource(resource) {
    setLinkError('');
    try {
      await Linking.openURL(resource.url);
    } catch (error) {
      console.warn(`Unable to open alcohol support resource: ${resource.title}`, error);
      setLinkError(`Could not open ${resource.title}. Please try again or visit ${resource.url} in your browser.`);
    }
  }

  async function openPhone(resource) {
    setLinkError('');
    try {
      await Linking.openURL(`tel:${resource.phone.dial}`);
    } catch (error) {
      console.warn(`Unable to open phone dialer for ${resource.phone.label}`, error);
      setLinkError(`Could not open your phone app. You can dial ${resource.phone.display} manually.`);
    }
  }

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <BackBar onBack={() => navigation.goBack()} theme={colors} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>
          Alcohol Support
        </Text>
        <Text style={[styles.paragraph, { color: colors.text }]}>
          Support for you or someone you care about.
        </Text>
        <Text accessibilityRole="header" style={[styles.heading, { color: colors.text }]}>
          Available resources
        </Text>

        <Text style={[styles.note, { color: colors.muted }]}>
          {country
            ? 'Using the country from your brewery search.'
            : 'No search country was selected. International resources are shown below.'}
        </Text>

        {Boolean(country) && (
          <View>
            <Text accessibilityRole="header" style={[styles.heading, { color: colors.text }]}>
              Resources for {country}
            </Text>
            {nationalResources.length === 0 && (
              <Text style={[styles.note, { color: colors.muted }]}>
                No verified national listing yet. See the resources below.
              </Text>
            )}
            {nationalResources.map((resource) => (
              <View key={resource.url} style={styles.resource}>
                <Pressable accessibilityRole="link" onPress={() => openResource(resource)} style={styles.link}>
                  <Text style={[styles.linkText, { color: colors.link }]}>{resource.title}</Text>
                </Pressable>
                {resource.phone && (
                  <Pressable
                    accessibilityRole="link"
                    accessibilityLabel={`Call ${resource.phone.label} at ${resource.phone.display}`}
                    onPress={() => openPhone(resource)}
                    style={styles.link}
                  >
                    <Text style={[styles.linkText, { color: colors.link }]}>
                      {resource.phone.display}
                    </Text>
                  </Pressable>
                )}
              </View>
            ))}
          </View>
        )}

        <Text accessibilityRole="header" style={[styles.heading, { color: colors.text }]}>
          International and family support
        </Text>
        {internationalAlcoholResources.map((resource) => (
          <View key={resource.url} style={styles.resource}>
            <Pressable accessibilityRole="link" onPress={() => openResource(resource)} style={styles.link}>
              <Text style={[styles.linkText, { color: colors.link }]}>{resource.title}</Text>
            </Pressable>
          </View>
        ))}
        {Boolean(linkError) && (
          <Text accessibilityRole="alert" style={[styles.paragraph, { color: colors.text }]}>
            {linkError}
          </Text>
        )}

        <View style={styles.safetyNote}>
          <Text style={[styles.note, { color: colors.muted }]}>
            If you may be physically dependent on alcohol, get medical advice before stopping suddenly.
          </Text>
          <Pressable
            accessibilityRole="link"
            onPress={() => openResource(nationalAlcoholResources.England[0])}
            style={styles.link}
          >
            <Text style={[styles.linkText, { color: colors.link }]}>NHS guidance on stopping drinking</Text>
          </Pressable>
        </View>
        <Pressable accessibilityRole="button" onPress={() => setDetailsOpen(true)} style={styles.link}>
          <Text style={[styles.linkText, { color: colors.link }]}>About these resources</Text>
        </Pressable>
      </ScrollView>

      <Modal visible={detailsOpen} animationType="slide" onRequestClose={() => setDetailsOpen(false)}>
        <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
          <View style={[styles.navigationBar, { borderBottomColor: colors.border }]}>
            <Pressable
              accessibilityRole="button"
              onPress={() => setDetailsOpen(false)}
              style={[styles.backButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <Text style={[styles.countryText, { color: colors.text }]}>Close</Text>
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.content}>
            <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>
              About these resources
            </Text>
            {[...nationalResources, ...internationalAlcoholResources].map((resource) => (
              <View key={resource.url}>
                <Text accessibilityRole="header" style={[styles.heading, { color: colors.text }]}>
                  {resource.title}
                </Text>
                <Text style={[styles.description, { color: colors.muted }]}>{resource.description}</Text>
              </View>
            ))}
            <Text style={[styles.description, { color: colors.muted }]}>
              General information, not medical advice. Resources checked {supportResourcesReviewedOn};
              availability and contact details may change. No health information is requested or saved by this page.
              Links open external websites with their own privacy policies.
            </Text>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  navigationBar: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingVertical: 8, borderBottomWidth: 1 },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 22, paddingVertical: 18 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  heading: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  paragraph: { fontSize: 15, lineHeight: 22, marginBottom: 8 },
  description: { fontSize: 15, lineHeight: 22, marginBottom: 16 },
  countryText: { fontSize: 15, flexShrink: 1 },
  resource: { marginBottom: 2 },
  link: { minHeight: 44, justifyContent: 'center', paddingVertical: 8 },
  linkText: { fontSize: 14, lineHeight: 20, textDecorationLine: 'underline', fontWeight: '600' },
  safetyNote: { marginTop: 8, marginBottom: 8 },
  note: { fontSize: 13, lineHeight: 18, marginBottom: 8 },
  backButton: { minWidth: 80, minHeight: 48, alignSelf: 'flex-start', borderWidth: 1, borderRadius: 8, alignItems: 'center', justifyContent: 'center', padding: 10 },
});
