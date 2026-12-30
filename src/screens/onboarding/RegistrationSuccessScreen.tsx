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

export default function RegistrationSuccessScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        <View style={styles.content}>
          <Image
            source={require("../../../assets/images/success-icon.webp")}
            style={styles.successImage}
            resizeMode="contain"
          />

          <Text style={styles.heading}>
            Your account is successfully registered
          </Text>

          <Text style={styles.description}>
            Your delivery partner account has been created{"\n"}
            successfully
          </Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={() => router.replace("/location")}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FAF8EA" },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 25,
    justifyContent: "space-between",
    alignItems: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  successImage: {
    width: 100,
    height: 100,
    marginBottom: 18,
  },
  heading: {
    color: "#29231F",
    fontSize: 15,
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 22,
  },
  description: {
    color: "#77736B",
    fontSize: 10,
    textAlign: "center",
    lineHeight: 16,
    marginTop: 12,
  },
  button: {
    width: "100%",
    height: 39,
    backgroundColor: "#FFD16A",
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#512B27",
    fontSize: 11,
    fontWeight: "700",
  },
});
