import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* ENCABEZADO */}

        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>
              USUARIOS APP
            </Text>

            <Text style={styles.title}>
              Bienvenido
            </Text>

            <Text style={styles.subtitle}>
              Gestiona y consulta información
              de usuarios fácilmente.
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="people"
              size={28}
              color="#FFFFFF"
            />
          </View>
        </View>

        {/* TARJETA PRINCIPAL */}

        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <Ionicons
              name="sparkles-outline"
              size={28}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.heroTitle}>
            Directorio de usuarios
          </Text>

          <Text style={styles.heroText}>
            Consulta la información de los
            usuarios obtenidos directamente
            desde nuestra API.
          </Text>

          <View style={styles.heroLine} />

          <View style={styles.heroFooter}>
            <View style={styles.statusDot} />

            <Text style={styles.statusText}>
              API conectada
            </Text>
          </View>
        </View>

        {/* FUNCIONES */}

        <Text style={styles.sectionTitle}>
          ¿Qué puedes hacer?
        </Text>

        <View style={styles.featureCard}>
          <View style={styles.featureIcon}>
            <Ionicons
              name="people-outline"
              size={23}
              color="#A78BFA"
            />
          </View>

          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>
              Consultar usuarios
            </Text>

            <Text style={styles.featureText}>
              Visualiza todos los usuarios
              disponibles en la API.
            </Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <View style={styles.featureIcon}>
            <Ionicons
              name="person-outline"
              size={23}
              color="#A78BFA"
            />
          </View>

          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>
              Ver información detallada
            </Text>

            <Text style={styles.featureText}>
              Accede a los datos completos de
              cada usuario.
            </Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <View style={styles.featureIcon}>
            <Ionicons
              name="cloud-outline"
              size={23}
              color="#A78BFA"
            />
          </View>

          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>
              Datos en tiempo real
            </Text>

            <Text style={styles.featureText}>
              La información se obtiene
              directamente desde la API.
            </Text>
          </View>
        </View>

        {/* INFORMACIÓN */}

        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#A78BFA"
          />

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              Navegación sencilla
            </Text>

            <Text style={styles.infoText}>
              Utiliza la barra inferior para
              desplazarte entre Inicio y Usuarios.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B0F19",
  },

  container: {
    padding: 20,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
    paddingTop: 8,
  },

  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    color: "#8B5CF6",
    marginBottom: 6,
  },

  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#FFFFFF",
  },

  subtitle: {
    marginTop: 7,
    maxWidth: 275,
    fontSize: 14,
    lineHeight: 21,
    color: "#94A3B8",
  },

  headerIcon: {
    width: 58,
    height: 58,
    borderRadius: 19,
    backgroundColor: "#7C3AED",

    justifyContent: "center",
    alignItems: "center",

    elevation: 6,

    shadowColor: "#7C3AED",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },

  heroCard: {
    backgroundColor: "#151B2B",

    borderRadius: 25,

    borderWidth: 1,
    borderColor: "#252D42",

    padding: 22,
    marginBottom: 28,

    elevation: 5,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  heroIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: "#7C3AED",

    justifyContent: "center",
    alignItems: "center",

    marginBottom: 18,
  },

  heroTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#F8FAFC",
    marginBottom: 8,
  },

  heroText: {
    fontSize: 14,
    lineHeight: 21,
    color: "#94A3B8",
  },

  heroLine: {
    height: 1,
    backgroundColor: "#252D42",
    marginVertical: 18,
  },

  heroFooter: {
    flexDirection: "row",
    alignItems: "center",
  },

  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#22C55E",
    marginRight: 8,
  },

  statusText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#CBD5E1",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#F8FAFC",
    marginBottom: 13,
  },

  featureCard: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#151B2B",

    borderRadius: 18,

    borderWidth: 1,
    borderColor: "#252D42",

    padding: 15,
    marginBottom: 11,
  },

  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,

    backgroundColor: "#1E1538",

    justifyContent: "center",
    alignItems: "center",

    marginRight: 13,
  },

  featureContent: {
    flex: 1,
  },

  featureTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#F8FAFC",
    marginBottom: 4,
  },

  featureText: {
    fontSize: 13,
    lineHeight: 18,
    color: "#94A3B8",
  },

  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",

    backgroundColor: "#111827",

    borderRadius: 18,

    borderWidth: 1,
    borderColor: "#252D42",

    padding: 16,
    marginTop: 12,
  },

  infoContent: {
    flex: 1,
    marginLeft: 11,
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#E2E8F0",
    marginBottom: 4,
  },

  infoText: {
    fontSize: 12,
    lineHeight: 18,
    color: "#64748B",
  },
});