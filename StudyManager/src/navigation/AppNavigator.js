// Study Manager - App Navigator (5 tabs - Digital Sanctuary Style)
import React from 'react';
import { View, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius } from '../theme';

// Screens
import HomeScreen from '../screens/HomeScreen';
import TaskListScreen from '../screens/TaskListScreen';
import TaskFormScreen from '../screens/TaskFormScreen';
import CalendarScreen from '../screens/CalendarScreen';
import AlertsScreen from '../screens/AlertsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TaskStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="TaskList" component={TaskListScreen} />
    <Stack.Screen name="TaskForm" component={TaskFormScreen} options={{ animation: 'slide_from_bottom' }} />
  </Stack.Navigator>
);

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            switch (route.name) {
              case 'Inicio':
                iconName = focused ? 'home' : 'home-outline';
                break;
              case 'Tareas':
                iconName = focused ? 'list' : 'list-outline';
                break;
              case 'Calendario':
                iconName = focused ? 'calendar' : 'calendar-outline';
                break;
              case 'Alertas':
                iconName = focused ? 'notifications' : 'notifications-outline';
                break;
              case 'Perfil':
                iconName = focused ? 'person' : 'person-outline';
                break;
              default:
                iconName = 'ellipse';
            }
            return (
              <View
                style={
                  focused
                    ? {
                        backgroundColor: colors.primaryFixed,
                        borderRadius: 16,
                        paddingHorizontal: 16,
                        paddingVertical: 4,
                        minWidth: 64,
                        alignItems: 'center',
                      }
                    : undefined
                }
              >
                <Ionicons name={iconName} size={22} color={color} />
              </View>
            );
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: '#434655',
          tabBarStyle: {
            backgroundColor: 'rgba(247, 249, 251, 0.88)',
            borderTopColor: 'transparent',
            borderTopWidth: 0,
            height: Platform.OS === 'ios' ? 88 : 68,
            paddingBottom: Platform.OS === 'ios' ? 28 : 12,
            paddingTop: 8,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            position: 'absolute',
            elevation: 0,
            shadowColor: 'rgba(0, 74, 198, 0.08)',
            shadowOffset: { width: 0, height: -12 },
            shadowOpacity: 1,
            shadowRadius: 32,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '600',
            letterSpacing: 0.5,
            textTransform: 'uppercase',
            marginTop: 2,
          },
        })}
      >
        <Tab.Screen name="Inicio" component={HomeScreen} />
        <Tab.Screen name="Tareas" component={TaskStack} />
        <Tab.Screen name="Calendario" component={CalendarScreen} />
        <Tab.Screen name="Alertas" component={AlertsScreen} />
        <Tab.Screen name="Perfil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
