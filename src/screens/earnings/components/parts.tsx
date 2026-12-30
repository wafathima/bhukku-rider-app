import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { s, ui } from "../../home/components/ui";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const Chevron = () => (
  <Icon name="chevron-right" size={s(20)} color="#1F1F1F" />
);

export const DateRow = ({ label }: { label: string }) => (
  <Pressable style={[ui.card, ui.row]}>
    <Icon name="calendar-blank-outline" size={s(18)} color="#1F1F1F" />
    <Text style={[ui.text, p.grow]}>{label}</Text>
    <Chevron />
  </Pressable>
);

export const Total = ({ label }: { label: string }) => (
  <View style={[ui.card, ui.row, p.cream]}>
    <Icon name="wallet-outline" size={s(28)} color="#1F1F1F" />
    <View style={p.grow}>
      <Text style={ui.title}>{label}</Text>
      <Text style={p.big}>₹ --</Text>
    </View>
  </View>
);

export const Row = ({
  label,
  sub,
  note,
  arrow,
  last,
  active,
  onPress,
}: {
  label: string;
  sub?: string;
  note?: string;
  arrow?: boolean;
  last?: boolean;
  active?: boolean;
  onPress?: () => void;
}) => (
  <Pressable
    style={[p.row, !last && p.line, active && p.cream]}
    onPress={onPress}
  >
    <View style={{ flex: 1 }}>
      <Text style={ui.text}>{label}</Text>
      {sub && <Text style={ui.small}>{sub}</Text>}
    </View>
    <View style={{ alignItems: "flex-end" }}>
      <Text style={ui.title}>₹ --</Text>
      {note && <Text style={[ui.small, { color: "#E5B53F" }]}>{note}</Text>}
    </View>
    {arrow && <Chevron />}
  </Pressable>
);

// Equal-height placeholders: real heights will come from backend values
export const Bars = ({ color }: { color: string }) => (
  <View style={p.chart}>
    {DAYS.map((day) => (
      <View key={day} style={p.column}>
        <Text style={ui.small}>--</Text>
        <View style={[p.bar, { backgroundColor: color }]} />
        <Text style={ui.small}>{day}</Text>
      </View>
    ))}
  </View>
);

const p = StyleSheet.create({
  grow: { flex: 1, marginLeft: s(10) },
  cream: { backgroundColor: "#FDF0CF" },
  big: { fontSize: s(20), fontWeight: "700", color: "#1F1F1F" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: s(52),
    gap: s(6),
    paddingHorizontal: s(6),
  },
  line: { borderBottomWidth: 1, borderColor: "#F0ECD9" },
  chart: { flexDirection: "row", marginTop: s(14) },
  column: { flex: 1, alignItems: "center", gap: s(4) },
  bar: { width: s(33), height: s(80), borderRadius: s(5) },
});

export default Row;
