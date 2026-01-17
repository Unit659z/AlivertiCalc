import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { ProfileScreen } from "../screens/ProfileScreen";
import { Ionicons } from "@expo/vector-icons"; 

import { AuthScreen } from "../screens/AuthScreen";
import { CalculatorScreen } from "../screens/CalculatorScreen";
import { HistoryScreen } from "../screens/HistoryScreen";
import { SearchScreen } from "../screens/SearchScreen";
import { HelpScreen } from "../screens/HelpScreen";

import {
  AuthStackParamList,
  MainTabParamList,
  RootStackParamList,
} from "../types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Навигатор для авторизации
const AuthNavigator = () => (
  <AuthStack.Navigator>
    <AuthStack.Screen
      name="Login"
      component={AuthScreen}
      options={{ title: "Вход" }}
    />
  </AuthStack.Navigator>
);

// Навигатор основного приложения
const MainNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: keyof typeof Ionicons.glyphMap;

        // Выбор иконки в зависимости от вкладки
        if (route.name === "Calculator") {
          iconName = focused ? "calculator" : "calculator-outline";
        } else if (route.name === "History") {
          iconName = focused ? "time" : "time-outline";
        } else if (route.name === "Search") {
          iconName = focused ? "search" : "search-outline";
        } else if (route.name === "Help") {
          iconName = focused ? "help-circle" : "help-circle-outline";
        } else {
          // Иконка для Профиля
          iconName = focused ? "person" : "person-outline";
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: "#007AFF",
      tabBarInactiveTintColor: "gray",
    })}
  >
    <Tab.Screen
      name="Calculator"
      component={CalculatorScreen}
      options={{ title: "Калькулятор" }}
    />
    <Tab.Screen
      name="History"
      component={HistoryScreen}
      options={{ title: "История" }}
    />
    <Tab.Screen
      name="Search"
      component={SearchScreen}
      options={{ title: "Поиск" }}
    />
    <Tab.Screen
      name="Help"
      component={HelpScreen}
      options={{ title: "Справка" }}
    />
    {/* Добавили экран Профиля */}
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{ title: "Профиль" }}
    />
  </Tab.Navigator>
);

// Главный навигатор (переключает между Auth и Main)
export const AppNavigator = () => {
  // Пока нет реальной проверки авторизации, стартуем с Auth
  // Но пользователь может нажать кнопку "Войти (Тест)"
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Auth" component={AuthNavigator} />
        <Stack.Screen name="Main" component={MainNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
