import { useRouter } from "expo-router";
import {
    Image,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NoOutletScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>

        <Image
          source={require("../../../assets/images/no-outlet-illustration.webp")}
          style={styles.illustration}
          resizeMode="contain"
        />

        <Text style={styles.heading}>No outlets linked to this account</Text>

        <Text style={styles.description}>
          Please check your login details once again{"\n"}
          or click below to register your outlet.
        </Text>

        <View style={styles.bottomButtons}>
          <Pressable
            style={styles.primaryButton}
            onPress={() => router.push("/registration-success")}
          >
            <Text style={styles.primaryText}>Register your outlet</Text>
          </Pressable>

          <Pressable
            style={styles.secondaryButton}
            onPress={() => router.replace("/login")}
          >
            <Text style={styles.secondaryText}>
              Login with a different account
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FAF8EA" },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  backButton: {
    width: "100%",
    height: 38,
    justifyContent: "center",
  },
  backArrow: { fontSize: 32, color: "#29231F" },
  illustration: {
    width: "100%",
    height: 230,
    marginTop: 12,
  },
  heading: {
    color: "#512B27",
    fontSize: 16,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 12,
  },
  description: {
    color: "#77736B",
    fontSize: 11,
    lineHeight: 17,
    textAlign: "center",
    marginTop: 12,
  },
  bottomButtons: {
    width: "100%",
    marginTop: "auto",
    marginBottom: 28,
    gap: 9,
  },
  primaryButton: {
    height: 39,
    borderRadius: 7,
    backgroundColor: "#FFD16A",
    justifyContent: "center",
    alignItems: "center",
  },
  primaryText: {
    color: "#512B27",
    fontSize: 11,
    fontWeight: "700",
  },
  secondaryButton: {
    height: 39,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "#FFD16A",
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryText: {
    color: "#E5B84E",
    fontSize: 10,
    fontWeight: "600",
  },
});
