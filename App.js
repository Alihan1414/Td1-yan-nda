import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_900Black,
} from '@expo-google-fonts/poppins';

import { colors } from './src/theme/colors';

// Screens
import DashboardScreen from './src/screens/DashboardScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ChartsScreen from './src/screens/ChartsScreen';
import ReportsScreen from './src/screens/ReportsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import AddEntryScreen from './src/screens/AddEntryScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// FAB Button
const CustomTabBarButton = ({ children, onPress }) => (
  <TouchableOpacity
    style={{ top: -20, justifyContent: 'center', alignItems: 'center' }}
    onPress={onPress}
  >
    <View style={{
      width: 60, height: 60, borderRadius: 30,
      backgroundColor: colors.primary,
      justifyContent: 'center', alignItems: 'center',
      shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35, shadowRadius: 10, elevation: 8,
    }}>
      {children}
    </View>
  </TouchableOpacity>
);

function MainTabs({ openAddModal }) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          height: 85,
          paddingBottom: 25,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontFamily: 'Poppins_500Medium',
          fontSize: 10,
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="Ana Sayfa"
        component={DashboardScreen}
        options={{ tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} /> }}
      />
      <Tab.Screen
        name="Grafikler"
        component={ChartsScreen}
        options={{ tabBarIcon: ({ color }) => <Ionicons name="stats-chart" size={24} color={color} /> }}
      />
      <Tab.Screen
        name="Ekle"
        component={DashboardScreen}
        options={{
          tabBarIcon: () => <Ionicons name="add" size={32} color="#FFFFFF" />,
          tabBarLabel: () => null,
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            openAddModal();
          },
        }}
      />
      <Tab.Screen
        name="Raporlar"
        component={ReportsScreen}
        options={{ tabBarIcon: ({ color }) => <Ionicons name="document-text" size={24} color={color} /> }}
      />
      <Tab.Screen
        name="Asistan"
        component={ProfileScreen}
        options={{ tabBarIcon: ({ color }) => <Ionicons name="chatbubble-ellipses" size={24} color={color} /> }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [addModalVisible, setAddModalVisible] = useState(false);

  let [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_900Black,
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
          <Stack.Screen name="Tabs">
            {(props) => <MainTabs {...props} openAddModal={() => setAddModalVisible(true)} />}
          </Stack.Screen>
          <Stack.Screen name="Ayarlar" component={SettingsScreen} options={{ presentation: 'modal' }} />
        </Stack.Navigator>
        <AddEntryScreen visible={addModalVisible} onClose={() => setAddModalVisible(false)} />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
