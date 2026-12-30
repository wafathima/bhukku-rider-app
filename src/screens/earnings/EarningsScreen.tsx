import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import BottomNavigation from "../home/components/BottomNavigation";
import Screen, { s, ui } from "../home/components/ui";
import { Bars, Chevron, Row } from "./components/parts";

export default function EarningsScreen() {
  const router = useRouter();

  return (
    <Screen footer={<BottomNavigation activeTab="Earnings" />}>
      <View
        style={{
          marginTop: s(12),
          borderRadius: s(9),
          overflow: "hidden",
          backgroundColor: "#FFF",
        }}
      >
        <View
          style={[
            ui.row,
            {
              backgroundColor: "#FFD16A",
              padding: s(14),
              justifyContent: "space-between",
            },
          ]}
        >
          <View>
            <Text style={[ui.title, { color: "#FFF" }]}>
              Today’s total earnings
            </Text>
            <Text style={[ui.title, { color: "#FFF", fontSize: s(22) }]}>
              ₹ --
            </Text>
          </View>
          <Icon name="wallet-outline" size={s(30)} color="#FFF" />
        </View>
        <Row
          label="Delivery earnings"
          onPress={() => router.push("/earnings-breakdown" as never)}
        />
        <Row label="Incentives" />
        <Row label="Tips" last />
      </View>

      <View style={[ui.row, ui.gap, { gap: s(8) }]}>
        {(
          [
            ["check-circle-outline", "Completed deliveries"],
            ["clock-outline", "Online time"],
          ] as const
        ).map(([icon, label]) => (
          <View key={label} style={ui.stat}>
            <Icon name={icon} size={s(20)} color="#1F1F1F" />
            <Text style={ui.small}>{label}</Text>
            <Text style={ui.title}>--</Text>
          </View>
        ))}
      </View>

      <View style={[ui.row, ui.gap, { justifyContent: "space-between" }]}>
        <Text style={ui.title}>Weekly earnings</Text>
        <Pressable
          style={[
            ui.row,
            {
              gap: s(6),
              padding: s(8),
              borderRadius: s(6),
              backgroundColor: "#FDF0CF",
            },
          ]}
          onPress={() => router.push("/weekly-earnings" as never)}
        >
          <Icon name="calendar-blank-outline" size={s(16)} color="#1F1F1F" />
          <Text style={ui.small}>This week</Text>
          <Chevron />
        </Pressable>
      </View>
      <Bars color="#D9D9D9" />
    </Screen>
  );
}
