import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";

export default function Dashboard() {
  const router = useRouter();
  const { email } = useLocalSearchParams();

  useEffect(() => {
    if (!email || typeof email !== "string" || email.trim() === "") {
      router.replace("/login");
    }
  }, [email, router]);

  if (!email || typeof email !== "string" || email.trim() === "") {
    return null;
  }

  const displayName = (email || "").split("@")[0] || "User";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello,</Text>
        <Text style={styles.name}>{displayName}</Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: "/profile",
              params: { email },
            })
          }
        >
          <Text style={styles.buttonText}>View Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace("/login")}
        >
          <Text style={[styles.buttonText, styles.logoutText]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 32,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  greeting: {
    fontSize: 14,
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 28,
    fontWeight: "600",
    color: "#000",
    marginTop: 4,
  },
  content: {
    padding: 24,
    gap: 12,
  },
  button: {
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
  },
  logoutText: {
    color: "#f44336",
  },
});