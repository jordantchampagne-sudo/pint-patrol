import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  classicTheme,
  lightTheme,
  magicTheme,
  theme as darkTheme,
} from './src/theme';

import { DetailsScreen } from './src/screens/DetailsScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { SearchScreen } from './src/screens/SearchScreen';
import { AlcoholSupportScreen } from './src/screens/AlcoholSupportScreen';
import { BeerGlossaryScreen } from './src/screens/BeerGlossaryScreen';
import { CommunityResourcesScreen } from './src/screens/CommunityResourcesScreen';
import { SafeRidesScreen } from './src/screens/SafeRidesScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [themeMode, setThemeMode] = useState('dark');
  const themes = {
    dark: darkTheme,
    light: lightTheme,
    classic: classicTheme,
    magic: magicTheme,
  };
  const activeTheme = themes[themeMode];

  return (
    <SafeAreaProvider>
      <View style={[styles.app, { backgroundColor: activeTheme.background }]}>
        <NavigationContainer>
          <StatusBar style={themeMode === 'dark' || themeMode === 'magic' ? 'light' : 'dark'} />
          <Stack.Navigator
            initialRouteName="Search"
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: activeTheme.background },
              animation: 'slide_from_right',
            }}
          >
            <Stack.Screen name="Search">
              {(props) => (
                <SearchScreen
                  {...props}
                  theme={activeTheme}
                  themeMode={themeMode}
                  onThemeModeChange={setThemeMode}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="Results">
              {(props) => <ResultsScreen {...props} theme={activeTheme} />}
            </Stack.Screen>
            <Stack.Screen name="Details">
              {(props) => <DetailsScreen {...props} theme={activeTheme} />}
            </Stack.Screen>
            <Stack.Screen name="BeerGlossary">
              {(props) => <BeerGlossaryScreen {...props} theme={activeTheme} />}
            </Stack.Screen>
            <Stack.Screen name="CommunityResources">
              {(props) => <CommunityResourcesScreen {...props} theme={activeTheme} />}
            </Stack.Screen>
            <Stack.Screen name="SafeRides">
              {(props) => <SafeRidesScreen {...props} theme={activeTheme} />}
            </Stack.Screen>
            <Stack.Screen
              name="AlcoholSupport"
              options={{
                contentStyle: { backgroundColor: themeMode === 'dark' || themeMode === 'magic' ? '#17191C' : '#F4F5F6' },
              }}
            >
              {(props) => <AlcoholSupportScreen {...props} themeMode={themeMode} />}
            </Stack.Screen>
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
  },
});
