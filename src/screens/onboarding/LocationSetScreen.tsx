import { Image, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LocationSetScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        <View style={styles.successCard}>
          <Image
            source={require("../../../assets/images/success-icon.webp")}
            style={styles.successImage}
            resizeMode="contain"
          />

          <Text style={styles.heading}>Location Set Successfully</Text>

          <Text style={styles.description}>
            Your current location has been set{"\n"}
            successfully.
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
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  successCard: {
    width: "100%",
    minHeight: 170,
    backgroundColor: "#FAF8EA",
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  successImage: {
    width: 48,
    height: 48,
    marginBottom: 12,
  },
  heading: {
    color: "#29231F",
    fontSize: 14,
    fontWeight: "800",
    textAlign: "center",
  },
  description: {
    color: "#77736B",
    fontSize: 10,
    lineHeight: 15,
    textAlign: "center",
    marginTop: 10,
  },
});
