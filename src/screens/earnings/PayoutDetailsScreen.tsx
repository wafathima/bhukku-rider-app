import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import Screen, { Button, Card, s, ui } from "../home/components/ui";
import { Chevron, DateRow, Row } from "./components/parts";

export default function PayoutDetailsScreen() {
  const router = useRouter();

  return (
    <Screen>
      <DateRow label="Select date" />
      <View
        style={[
          ui.card,
          ui.row,
          { alignItems: "flex-start", backgroundColor: "#FDF0CF" },
        ]}
      >
        <View style={ui.badge}>
          <Icon name="check" size={s(18)} color="#FFF" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={ui.text}>Payout status</Text>
          <Text style={ui.bannerText}>--</Text>
          <Text style={ui.small}>Payout message: --</Text>
        </View>
      </View>
      {(
        [
          ["calendar-blank-outline", "Next payout", "Schedule: --"],
          ["bank-outline", "Payment method", "Account: --"],
        ] as const
      ).map(([icon, label, sub]) => (
        <View key={label} style={[ui.card, ui.row]}>
          <Icon name={icon} size={s(28)} color="#1F1F1F" style={ui.lead} />
          <View style={{ flex: 1 }}>
            <Text style={ui.small}>{label}</Text>
            <Text style={ui.title}>--</Text>
            <Text style={ui.small}>{sub}</Text>
          </View>
          {icon === "bank-outline" && <Chevron />}
        </View>
      ))}
      <Card>
        <Text style={ui.title}>Recent payouts</Text>
        {[0, 1, 2].map((i) => (
          <Row
            key={i}
            label="Date: --"
            note="Status: --"
            arrow
            last={i === 2}
          />
        ))}
      </Card>
      <Button
        title="View transaction history"
        onPress={() => router.push("/earnings-breakdown" as never)}
      />
    </Screen>
  );
}
