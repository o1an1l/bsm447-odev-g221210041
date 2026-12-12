
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import GamesScreen from './src/screens/GamesScreen';
import GameDetailScreen from './src/screens/GameDetailScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';

import { FavoritesProvider } from './src/context/FavoritesContext';

import colors from './src/constants/colors';

// Ekranlar arasındaki geçişleri yönetiyoruz.
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Uygulamanın alt sekmelerini oluşturuyoruz.
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 5,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.secondaryText,
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tab.Screen
        name="GamesTab"
        component={GamesScreen}
        options={{
          title: 'Oyunlar',
          tabBarLabel: 'Oyunlar',
        }}
      />

      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{
          title: 'Kaydedilenler',
          tabBarLabel: 'Kaydedilenler',
        }}
      />
    </Tab.Navigator>
  );
}

// Uygulamanın başlangıç noktası.
export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: colors.surface,
            },
            headerTintColor: colors.text,
            contentStyle: {
              backgroundColor: colors.background,
            },
          }}
        >
          <Stack.Screen
            name="MainTabs"
            component={MainTabs}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="GameDetail"
            component={GameDetailScreen}
            options={{ title: 'Oyun Detayı' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}
