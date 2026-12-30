import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Dimensions,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BottomNavigation from "./components/BottomNavigation";
import HomeHeader from "./components/HomeHeader";
import RiderStats from "./components/RiderStats";

const { width } = Dimensions.get("window");
const s = (n: number) => (Math.min(width, 430) / 390) * n;
export default function HomeOfflineScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <HomeHeader />

        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.halo}>
              <View style={styles.dot} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>You are offline</Text>
              <Text style={styles.sub}>
                Go online to start receiving delivery requests
              </Text>
            </View>
          </View>
          <Pressable
            style={styles.button}
            onPress={() => router.replace("/home-online")}
          >
            <Text style={styles.buttonText}>Go online</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <RiderStats />
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Earnings &amp; performance</Text>
          {[
            ["Acceptance rate", "--"],
            ["Completion rate", "--"],
            ["Rating", "--"],
          ].map(([label, value], i) => (
            <View
              key={label}
              style={[
                styles.row,
                styles.line,
                i === 2 && { borderBottomWidth: 0 },
              ]}
            >
              <Text style={[styles.sub, { flex: 1 }]}>{label}</Text>
              <Text style={styles.title}>{value}</Text>
              <Feather name="chevron-right" size={s(18)} color="#1F1F1F" />
            </View>
          ))}
        </View>

        <View style={[styles.card, styles.row, { backgroundColor: "#FDF1D2" }]}>
          <Ionicons
            name="sparkles-outline"
            size={s(22)}
            color="#F2C14E"
            style={styles.icon}
          />
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { color: "#F2C14E" }]}>
              More deliveries, more earnings
            </Text>
            <Text style={styles.sub}>Keep going! you're almost there.</Text>
          </View>
        </View>

        <View style={[styles.card, styles.row]}>
          <Ionicons
            name="bulb-outline"
            size={s(22)}
            color="#F2B51D"
            style={styles.icon}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Quick tips</Text>
            <Text style={styles.sub}>
              Stay online during peak hours for more delivery requests.
            </Text>
          </View>
        </View>
      </ScrollView>
      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FAF8EA" },
  content: { paddingHorizontal: s(14), paddingTop: s(8), paddingBottom: s(16) },
  card: {
    marginTop: s(14),
    padding: s(14),
    borderWidth: 1,
    borderColor: "#F1ECD8",
    borderRadius: s(10),
  },
  row: { flexDirection: "row", alignItems: "center" },
  halo: {
    width: s(26),
    height: s(26),
    borderRadius: s(13),
    marginRight: s(10),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E4E4E0",
  },
  dot: {
    width: s(14),
    height: s(14),
    borderRadius: s(7),
    backgroundColor: "#777777",
  },
  title: { fontSize: s(14), fontWeight: "700", color: "#1F1F1F" },
  sub: { fontSize: s(12), lineHeight: s(18), color: "#555" },
  tiny: { fontSize: s(9), color: "#666", marginTop: s(4) },
  button: {
    ...{ backgroundColor: "#FFD16A" },
    height: s(42),
    marginTop: s(14),
    borderRadius: s(7),
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { fontSize: s(13), fontWeight: "600", color: "#3A2A14" },
  line: {
    minHeight: s(52),
    borderBottomWidth: 1,
    borderColor: "#F1ECD8",
    gap: s(6),
  },
  icon: { marginRight: s(12) },
  photo: {
    width: s(56),
    height: s(56),
    borderRadius: s(28),
    marginRight: s(12),
    backgroundColor: "#FFF1C9",
    alignItems: "center",
    justifyContent: "center",
  },
});
