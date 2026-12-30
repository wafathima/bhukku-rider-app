import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Alert,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { s } from "../home/components/ui";

export default function CallSupportScreen() {
  const router = useRouter();

  const handleCall = () => {
    // Add the official support phone number when provided.
    Alert.alert(
      "Support number unavailable",
      "The support phone number will be added when provided by the backend team.",
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Icon name="arrow-left" size={s(23)} color="#1F1F1F" />
          </Pressable>

          <Text style={styles.headerTitle}>Call Support</Text>

          <View style={{ width: s(23) }} />
        </View>

        {/* Center Content */}
        <View style={styles.centerContent}>
          <View style={styles.outerCircle}>
            <View style={styles.innerCircle}>
              <Icon name="phone-outline" size={s(43)} color="#292929" />
            </View>
          </View>

          <View style={styles.messageContainer}>
            <Text style={styles.heading}>Call our Support Team</Text>

            <Text style={styles.description}>
              Speak directly with our support{"\n"}
              executive for quick assistance.
            </Text>
          </View>
        </View>

        {/* Call Button */}
        <View style={styles.bottomContainer}>
          <Pressable
            style={styles.callButton}
            onPress={handleCall}
            accessibilityRole="button"
          >
            <Icon name="phone-outline" size={s(19)} color="#292929" />

            <Text style={styles.callButtonText}>Call Now</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8EB",
  },
  container: {
    flex: 1,
    backgroundColor: "#FAF8EB",
    paddingHorizontal: s(16),
  },
  header: {
    minHeight: s(48),
    flexDirection: "row",
    alignItems: "center",
    gap: s(14),
  },
  headerTitle: {
    flex: 1,
    fontSize: s(16),
    fontWeight: "600",
    color: "#1F1F1F",
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: s(35),
  },
  outerCircle: {
    width: s(112),
    height: s(112),
    borderRadius: s(56),
    backgroundColor: "#FFF0CE",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: s(28),
  },
  innerCircle: {
    width: s(76),
    height: s(76),
    borderRadius: s(38),
    backgroundColor: "#FFD16A",
    alignItems: "center",
    justifyContent: "center",
  },
  messageContainer: {
    alignItems: "center",
    gap: s(7),
  },
  heading: {
    fontSize: s(15),
    fontWeight: "700",
    color: "#1F1F1F",
  },
  description: {
    fontSize: s(10),
    color: "#858585",
    textAlign: "center",
    lineHeight: s(15),
  },
  bottomContainer: {
    paddingBottom: s(18),
  },
  callButton: {
    height: s(46),
    backgroundColor: "#FFD16A",
    borderRadius: s(8),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(9),
  },
  callButtonText: {
    fontSize: s(12),
    fontWeight: "700",
    color: "#292929",
  },
});
