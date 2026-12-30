import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { Dimensions, StyleSheet, Text, View } from "react-native";

const { width } = Dimensions.get("window");
const s = (n: number) => (Math.min(width, 430) / 390) * n;
const STATS = [
  { icon: "currency-inr", value: "--", label: "Today's earnings" },
  { icon: "check-circle-outline", value: "--", label: "Completed" },
  { icon: "bike", value: "--", label: "Today's earnings" },
] as const;

export default function RiderStats() {
  return (
    <View style={styles.row}>
      {STATS.map((item) => (
        <View key={item.icon} style={styles.tile}>
          <Icon name={item.icon} size={s(22)} color="#1F1F1F" />
          <Text style={styles.value}>{item.value}</Text>
          <Text style={styles.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: s(8) },
  tile: {
    flex: 1,
    alignItems: "center",
    paddingVertical: s(10),
    borderWidth: 1,
    borderColor: "#F1ECD8",
    borderRadius: s(8),
  },
  value: {
    fontSize: s(14),
    fontWeight: "700",
    color: "#1F1F1F",
    marginTop: s(5),
  },
  label: {
    fontSize: s(11),
    color: "#666",
    marginTop: s(3),
    textAlign: "center",
  },
});
