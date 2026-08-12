import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import UsersScreen from "../screens/UsersScreen";

export type MainTabParamList = {
  Home: undefined;
  Users: undefined;
};

const Tab =
  createBottomTabNavigator<MainTabParamList>();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: "#A78BFA",
        tabBarInactiveTintColor: "#64748B",

        tabBarStyle: {
          height: 72,
          paddingTop: 8,
          paddingBottom: 10,

          backgroundColor: "#111827",

          borderTopWidth: 1,
          borderTopColor: "#252D42",

          elevation: 10,

          shadowColor: "#000000",
          shadowOffset: {
            width: 0,
            height: -3,
          },
          shadowOpacity: 0.25,
          shadowRadius: 8,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "700",
          marginTop: 2,
        },

        tabBarIcon: ({
          focused,
          color,
          size,
        }) => {
          let iconName:
            | keyof typeof Ionicons.glyphMap;

          if (route.name === "Home") {
            iconName = focused
              ? "home"
              : "home-outline";
          } else {
            iconName = focused
              ? "people"
              : "people-outline";
          }

          return (
            <Ionicons
              name={iconName}
              size={focused ? 25 : 23}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: "Inicio",
        }}
      />

      <Tab.Screen
        name="Users"
        component={UsersScreen}
        options={{
          tabBarLabel: "Usuarios",
        }}
      />
    </Tab.Navigator>
  );
}