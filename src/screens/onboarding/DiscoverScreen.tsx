import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Dimensions,
    Image,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Figma frame is 390 wide. Every number below is a Figma value.
const { width } = Dimensions.get("window");
const s = (n: number) => (Math.min(width, 430) / 390) * n;

export default function DiscoverScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        {/* Rider illustration */}
        <Image
          source={require("../../../assets/images/rider-illustration.png")}
          style={styles.riderImage}
          resizeMode="contain"
        />

        {/* Heading */}
        <Text style={styles.heading}>
          Delicious Food{"\n"}
          Delivered To You
        </Text>

        <Text style={styles.description}>
          Order from your favourite restaurants and get it{"\n"}
          delivered fresh & fast.
        </Text>

        {/* Get Started button */}
        <Pressable
          style={({ pressed }) => [
            styles.getStartedButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push("/register")}
        >
          <Text style={styles.buttonText}>Get Started</Text>
          <Feather name="arrow-right" size={s(16)} color="#29231F" />
        </Pressable>

        <View style={styles.spacer} />

        {/* Login link */}
        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <Pressable onPress={() => router.push("/login")}>
            <Text style={styles.loginLink}>Login</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8EA",
  },

  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: s(14),
    paddingBottom: s(59),
  },

  riderImage: {
    width: s(292),
    height: s(280),
    marginTop: s(78),
  },

  heading: {
    marginTop: s(52),
    color: "#512B27",
    fontSize: s(20),
    lineHeight: s(31),
    fontWeight: "700",
    textAlign: "center",
  },

  description: {
    marginTop: s(19),
    color: "#292929",
    fontSize: s(13),
    lineHeight: s(20),
    textAlign: "center",
  },

  getStartedButton: {
    width: "100%",
    height: s(44),
    marginTop: s(34),
    backgroundColor: "#FFD16A",
    borderRadius: s(9),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(8),
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  buttonPressed: {
    opacity: 0.8,
  },

  buttonText: {
    color: "#29231F",
    fontSize: s(14),
    fontWeight: "700",
  },

  spacer: {
    flex: 1,
  },

  loginContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  loginText: {
    color: "#858585",
    fontSize: s(13),
    lineHeight: s(18),
  },

  loginLink: {
    color: "#F2C45E",
    fontSize: s(13),
    lineHeight: s(18),
    fontWeight: "500",
  },
});
