import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  FlatList,
  RefreshControl,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  BottomTabScreenProps,
} from "@react-navigation/bottom-tabs";

import {
  MainTabParamList,
} from "../navigation/MainTabs";

import UserCard, {
  User,
} from "../components/UserCard";

type Props = BottomTabScreenProps<
  MainTabParamList,
  "Users"
>;

const API_URL =
  "https://jsonplaceholder.typicode.com/users";

export default function UsersScreen({
  navigation,
}: Props) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const getUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(
          "No se pudo obtener la información."
        );
      }

      const data: User[] = await response.json();

      setUsers(data);
    } catch (error) {
      setError(
        "No fue posible conectar con la API."
      );
    } finally {
      setLoading(false);
    }
  };

  const refreshUsers = async () => {
    try {
      setRefreshing(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error();
      }

      const data: User[] = await response.json();

      setUsers(data);
    } catch (error) {
      setError(
        "No fue posible actualizar los usuarios."
      );
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <View style={styles.loadingIcon}>
            <Ionicons
              name="people"
              size={30}
              color="#FFFFFF"
            />
          </View>

          <ActivityIndicator
            size="large"
            color="#7C3AED"
          />

          <Text style={styles.loadingTitle}>
            Cargando usuarios
          </Text>

          <Text style={styles.loadingText}>
            Estamos obteniendo la información...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <View style={styles.errorIcon}>
            <Ionicons
              name="cloud-offline-outline"
              size={35}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.errorTitle}>
            Algo salió mal
          </Text>

          <Text style={styles.errorText}>
            {error}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (users.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="people-outline"
              size={35}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.emptyTitle}>
            No hay usuarios
          </Text>

          <Text style={styles.emptyText}>
            La API no devolvió usuarios.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>
              DIRECTORIO
            </Text>

            <Text style={styles.title}>
              Usuarios
            </Text>

            <Text style={styles.subtitle}>
              Personas registradas en el sistema
            </Text>
          </View>

          <View style={styles.counter}>
            <Ionicons
              name="people"
              size={18}
              color="#FFFFFF"
            />

            <Text style={styles.counterText}>
              {users.length}
            </Text>
          </View>
        </View>

        <FlatList
          data={users}
          keyExtractor={(item) =>
            item.id.toString()
          }
          renderItem={({ item }) => (
            <UserCard
              user={item}
              onPress={() =>
                navigation
                  .getParent()
                  ?.navigate("UserDetail", {
                    user: item,
                  })
              }
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refreshUsers}
              tintColor="#7C3AED"
              colors={["#7C3AED"]}
            />
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B0F19",
  },

  container: {
    flex: 1,
    paddingHorizontal: 18,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 18,
    paddingBottom: 18,
  },

  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    color: "#8B5CF6",
    marginBottom: 5,
  },

  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#FFFFFF",
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#94A3B8",
  },

  counter: {
    minWidth: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 5,

    elevation: 5,

    shadowColor: "#7C3AED",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },

  counterText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
  },

  list: {
    paddingTop: 5,
    paddingBottom: 25,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  loadingIcon: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  loadingTitle: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  loadingText: {
    marginTop: 7,
    fontSize: 14,
    color: "#94A3B8",
    textAlign: "center",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  errorIcon: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: "#EF4444",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  errorTitle: {
    fontSize: 23,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  errorText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#94A3B8",
    textAlign: "center",
  },

  emptyIcon: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: "#334155",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 23,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 15,
    color: "#94A3B8",
    textAlign: "center",
  },
});