import { Feather } from "@expo/vector-icons";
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
export default function HomeOnlineScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <HomeHeader showBell />

        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.halo}>
              <View style={styles.dot} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>You are online</Text>
              <Text style={styles.sub}>Ready to receive delivery requests</Text>
            </View>
          </View>
          <Pressable
            style={styles.button}
            onPress={() => router.replace("/home-offline")}
          >
            <Text style={styles.buttonText}>Go offline</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <RiderStats />
          <View style={[styles.row, { marginTop: s(14) }]}>
            <Feather name="clock" size={s(16)} color="#1F1F1F" />
            <Text style={[styles.title, { flex: 1, marginLeft: s(6) }]}>
              Online time
            </Text>
            <Text style={styles.title}>--</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>New delivery request</Text>
          <View style={[styles.row, { marginTop: s(12) }]}>
            {/* Replace with the restaurant photo exported from Figma */}
            <View style={styles.photo}>
              <Feather name="coffee" size={s(24)} color="#B58A00" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Restaurant name: --</Text>
              <Text style={styles.sub}>Category: --</Text>
              <Text style={styles.tiny}>Pick up: -- | Customer: --</Text>
            </View>
          </View>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>View request</Text>
          </Pressable>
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
    backgroundColor: "#FFF1C9",
  },
  dot: {
    width: s(14),
    height: s(14),
    borderRadius: s(7),
    backgroundColor: "#FFD16A",
  },
  title: { fontSize: s(14), fontWeight: "700", color: "#1F1F1F" },
  sub: { fontSize: s(12), lineHeight: s(18), color: "#555" },
  tiny: { fontSize: s(9), color: "#666", marginTop: s(4) },
  button: {
    ...{ borderWidth: 1, borderColor: "#FFD16A" },
    height: s(42),
    marginTop: s(14),
    borderRadius: s(7),
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { fontSize: s(13), fontWeight: "600", color: "#F2C45E" },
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
