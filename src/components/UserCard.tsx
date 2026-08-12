import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

interface UserCardProps {
  user: User;
  onPress: () => void;
}

export default function UserCard({
  user,
  onPress,
}: UserCardProps) {
  const initial = user.name
    .charAt(0)
    .toUpperCase();

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={onPress}
    >
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {initial}
          </Text>
        </View>

        <View style={styles.onlineIndicator} />
      </View>

      <View style={styles.info}>
        <Text
          style={styles.name}
          numberOfLines={1}
        >
          {user.name}
        </Text>

        <View style={styles.usernameContainer}>
          <Ionicons
            name="at-outline"
            size={14}
            color="#8B5CF6"
          />

          <Text
            style={styles.username}
            numberOfLines={1}
          >
            {user.username}
          </Text>
        </View>

        <View style={styles.emailContainer}>
          <Ionicons
            name="mail-outline"
            size={14}
            color="#64748B"
          />

          <Text
            style={styles.email}
            numberOfLines={1}
          >
            {user.email}
          </Text>
        </View>
      </View>

      <View style={styles.arrowContainer}>
        <Ionicons
          name="chevron-forward"
          size={19}
          color="#CBD5E1"
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#151B2B",

    borderRadius: 20,

    borderWidth: 1,
    borderColor: "#252D42",

    padding: 15,
    marginBottom: 13,

    elevation: 4,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },

  avatarContainer: {
    position: "relative",
    marginRight: 14,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 18,

    backgroundColor: "#7C3AED",

    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    fontSize: 21,
    fontWeight: "900",
    color: "#FFFFFF",
  },

  onlineIndicator: {
    position: "absolute",

    width: 12,
    height: 12,

    borderRadius: 6,

    backgroundColor: "#22C55E",

    borderWidth: 2,
    borderColor: "#151B2B",

    right: -2,
    bottom: -2,
  },

  info: {
    flex: 1,
    minWidth: 0,
  },

  name: {
    fontSize: 17,
    fontWeight: "800",
    color: "#F8FAFC",
    marginBottom: 5,
  },

  usernameContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },

  username: {
    marginLeft: 5,
    fontSize: 13,
    fontWeight: "600",
    color: "#A78BFA",
  },

  emailContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  email: {
    flex: 1,
    marginLeft: 5,
    fontSize: 12,
    color: "#94A3B8",
  },

  arrowContainer: {
    width: 34,
    height: 34,

    borderRadius: 12,

    backgroundColor: "#1E2638",

    justifyContent: "center",
    alignItems: "center",

    marginLeft: 10,
  },
});