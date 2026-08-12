import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { User } from "../components/UserCard";

interface UserDetailScreenProps {
  route: {
    params: {
      user: User;
    };
  };
}

export default function UserDetailScreen({
  route,
}: UserDetailScreenProps) {
  const { user } = route.params;

  const initial = user.name
    .charAt(0)
    .toUpperCase();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* PERFIL */}

        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {initial}
                </Text>
              </View>

              <View style={styles.onlineIndicator} />
            </View>

            <View style={styles.profileInfo}>
              <Text
                style={styles.name}
                numberOfLines={2}
              >
                {user.name}
              </Text>

              <View style={styles.usernameContainer}>
                <Ionicons
                  name="at-outline"
                  size={15}
                  color="#C4B5FD"
                />

                <Text style={styles.username}>
                  {user.username}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.profileDivider} />

          <View style={styles.profileId}>
            <Ionicons
              name="person-circle-outline"
              size={18}
              color="#A78BFA"
            />

            <Text style={styles.profileIdText}>
              ID de usuario: {user.id}
            </Text>
          </View>
        </View>

        {/* CONTACTO */}

        <SectionHeader
          icon="call-outline"
          title="Contacto"
        />

        <View style={styles.infoCard}>
          <InfoRow
            icon="mail-outline"
            label="Correo electrónico"
            value={user.email}
          />

          <InfoRow
            icon="call-outline"
            label="Teléfono"
            value={user.phone}
          />

          <InfoRow
            icon="globe-outline"
            label="Sitio web"
            value={user.website}
          />
        </View>

        {/* DIRECCIÓN */}

        <SectionHeader
          icon="location-outline"
          title="Dirección"
        />

        <View style={styles.infoCard}>
          <InfoRow
            icon="map-outline"
            label="Calle"
            value={user.address.street}
          />

          <InfoRow
            icon="home-outline"
            label="Suite"
            value={user.address.suite}
          />

          <InfoRow
            icon="business-outline"
            label="Ciudad"
            value={user.address.city}
          />

          <InfoRow
            icon="mail-outline"
            label="Código postal"
            value={user.address.zipcode}
          />

          <InfoRow
            icon="navigate-outline"
            label="Coordenadas"
            value={`${user.address.geo.lat}, ${user.address.geo.lng}`}
            last
          />
        </View>

        {/* EMPRESA */}

        <SectionHeader
          icon="briefcase-outline"
          title="Empresa"
        />

        <View style={styles.infoCard}>
          <InfoRow
            icon="business-outline"
            label="Nombre"
            value={user.company.name}
          />

          <InfoRow
            icon="chatbubble-outline"
            label="Frase"
            value={user.company.catchPhrase}
          />

          <InfoRow
            icon="analytics-outline"
            label="Actividad"
            value={user.company.bs}
            last
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

interface SectionHeaderProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
}

function SectionHeader({
  icon,
  title,
}: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionIcon}>
        <Ionicons
          name={icon}
          size={18}
          color="#A78BFA"
        />
      </View>

      <Text style={styles.sectionTitle}>
        {title}
      </Text>
    </View>
  );
}

interface InfoRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  last?: boolean;
}

function InfoRow({
  icon,
  label,
  value,
  last = false,
}: InfoRowProps) {
  return (
    <View
      style={[
        styles.row,
        !last && styles.rowBorder,
      ]}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={19}
          color="#A78BFA"
        />
      </View>

      <View style={styles.rowContent}>
        <Text style={styles.label}>
          {label}
        </Text>

        <Text style={styles.value}>
          {value}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B0F19",
  },

  container: {
    padding: 18,
    paddingBottom: 35,
  },

  profileCard: {
    backgroundColor: "#151B2B",
    borderRadius: 24,

    borderWidth: 1,
    borderColor: "#252D42",

    padding: 20,
    marginBottom: 25,

    elevation: 5,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  profileTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatarContainer: {
    position: "relative",
    marginRight: 16,
  },

  avatar: {
    width: 76,
    height: 76,
    borderRadius: 24,

    backgroundColor: "#7C3AED",

    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    fontSize: 32,
    fontWeight: "900",
    color: "#FFFFFF",
  },

  onlineIndicator: {
    position: "absolute",

    width: 15,
    height: 15,

    borderRadius: 8,

    backgroundColor: "#22C55E",

    borderWidth: 3,
    borderColor: "#151B2B",

    right: -2,
    bottom: -2,
  },

  profileInfo: {
    flex: 1,
  },

  name: {
    fontSize: 23,
    fontWeight: "900",
    color: "#F8FAFC",
  },

  usernameContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 7,
  },

  username: {
    marginLeft: 5,
    fontSize: 14,
    fontWeight: "600",
    color: "#A78BFA",
  },

  profileDivider: {
    height: 1,
    backgroundColor: "#252D42",
    marginVertical: 18,
  },

  profileId: {
    flexDirection: "row",
    alignItems: "center",
  },

  profileIdText: {
    marginLeft: 8,
    fontSize: 13,
    color: "#94A3B8",
    fontWeight: "600",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 3,
  },

  sectionIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,

    backgroundColor: "#1E1538",

    justifyContent: "center",
    alignItems: "center",

    marginRight: 9,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#F8FAFC",
  },

  infoCard: {
    backgroundColor: "#151B2B",

    borderRadius: 19,

    borderWidth: 1,
    borderColor: "#252D42",

    paddingHorizontal: 15,

    marginBottom: 22,

    elevation: 3,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 7,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },

  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#252D42",
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 13,

    backgroundColor: "#1E2638",

    justifyContent: "center",
    alignItems: "center",

    marginRight: 12,
  },

  rowContent: {
    flex: 1,
  },

  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#64748B",
    marginBottom: 3,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  value: {
    fontSize: 14,
    lineHeight: 20,
    color: "#E2E8F0",
    fontWeight: "500",
  },
});