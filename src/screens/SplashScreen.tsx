import { View, Text, StyleSheet, ActivityIndicator } from "react-native";

import { colors } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.logo}>
        <Ionicons name="school" size={48} color={colors.primaryDark} />
      </View>

      <Text style={styles.title}>TutorHub</Text>

      <View style={styles.accentLine} />

      <Text style={styles.subtitle}>Learn together. Grow together.</Text>

      <ActivityIndicator
        size="large"
        color={colors.accent}
        style={styles.loader}
      />

      <Text style={styles.loadingText}>Loading your session...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primaryDark,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  logo: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: colors.accent,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },

  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: colors.accent,
  },

  accentLine: {
    width: 60,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.accent,
    marginTop: 12,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: colors.white,
    marginTop: 8,
    textAlign: "center",
  },

  loader: {
    marginTop: 40,
  },

  loadingText: {
    fontSize: 14,
    color: colors.primaryLight,
    marginTop: 16,
    textAlign: "center",
  },
});
