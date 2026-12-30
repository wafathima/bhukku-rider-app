import { useRouter } from "expo-router";
import {
  Alert,
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LocationScreen() {
  const router = useRouter();

  const handleUseLocation = () => {
    // Demo navigation only. Real device location permission
    // and GPS integration will be added later.
    router.push("/location-set");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>

        <Image
          source={require("../../../assets/images/location-icon.webp")}
          style={styles.locationImage}
          resizeMode="contain"
        />

        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Where are you currently located?</Text>

          <Text style={styles.description}>
            Set your current location to receive nearby{"\n"}
            delivery requests and get accurate navigation.
          </Text>
        </View>

        <Pressable style={styles.locationButton} onPress={handleUseLocation}>
          <Text style={styles.locationButtonText}>◎ Use current location</Text>
        </Pressable>

        <Pressable
          style={styles.manualLocation}
          onPress={() =>
            Alert.alert(
              "Enter Location",
              "Manual location entry will be added later.",
            )
          }
        >
          <Text style={styles.manualLocationText}>Enter location →</Text>
        </Pressable>

        <View style={styles.privacyContainer}>
          <Text style={styles.lockIcon}>♙</Text>
          <Text style={styles.privacyText}>
            Your location will be used to match you with nearby{"\n"}
            deliveries and provide accurate navigation.
          </Text>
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
  },
  backButton: {
    height: 38,
    justifyContent: "center",
  },
  backArrow: {
    fontSize: 32,
    color: "#29231F",
  },
  locationImage: {
    width: 155,
    height: 155,
    alignSelf: "center",
    marginTop: 20,
    marginBottom: 15,
  },
  headingContainer: {
    alignItems: "center",
    marginTop: 8,
  },
  heading: {
    fontSize: 14,
    fontWeight: "800",
    color: "#29231F",
    textAlign: "center",
  },
  description: {
    fontSize: 10,
    lineHeight: 15,
    color: "#55514B",
    textAlign: "center",
    marginTop: 10,
  },
  locationButton: {
    height: 37,
    borderRadius: 7,
    backgroundColor: "#FFD16A",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 25,
  },
  locationButtonText: {
    color: "#512B27",
    fontSize: 10,
    fontWeight: "700",
  },
  manualLocation: {
    alignSelf: "center",
    paddingVertical: 15,
  },
  manualLocationText: {
    color: "#F0C45E",
    fontSize: 10,
    fontWeight: "600",
  },
  privacyContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },
  lockIcon: {
    color: "#77736B",
    fontSize: 13,
    marginRight: 6,
  },
  privacyText: {
    color: "#858078",
    fontSize: 9,
    lineHeight: 14,
    textAlign: "center",
  },
});
