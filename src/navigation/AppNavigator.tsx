import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MainTabs from "./MainTabs";
import UserDetailScreen from "../screens/UserDetailScreen";

export type RootStackParamList = {
  Main: undefined;
  UserDetail: {
    user: any;
  };
};

const Stack =
  createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={MainTabs}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="UserDetail"
        component={UserDetailScreen}
        options={{
          title: "Detalle del usuario",
          headerBackTitle: "Volver",
          headerTintColor: "#111827",
        }}
      />
    </Stack.Navigator>
  );
}