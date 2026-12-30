import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import Screen, { Button, Card, s, ui } from "../home/components/ui";

export default function DeliveryCompletedScreen() {
  const router = useRouter();

  return (
    <Screen>
      <View
        style={{
          alignSelf: "center",
          marginTop: s(14),
          width: s(54),
          height: s(54),
          borderRadius: s(8),
          backgroundColor: "#FFD16A",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ fontSize: s(32), color: "#FFF", fontWeight: "800" }}>
          ✓
        </Text>
      </View>
      <Text
        style={[ui.title, ui.gap, { textAlign: "center", fontSize: s(17) }]}
      >
        Order delivered successfully
      </Text>
      <Text style={[ui.small, { textAlign: "center" }]}>
        Great job! You’ve completed the delivery
      </Text>
      <Card>
        <Text style={ui.text}>Order Id{"\n"}#--</Text>
      </Card>
      <Card>
        {[
          "Delivery earnings",
          "Today’s total earnings",
          "Completed deliveries",
          "Today’s distance",
        ].map((label) => (
          <Text key={label} style={[ui.text, { marginVertical: s(5) }]}>
            {label}
            {"\n"}
            <Text style={ui.title}>--</Text>
          </Text>
        ))}
      </Card>
      <Card>
        <Text style={ui.bannerText}>Earning summary</Text>
        {["Base earnings", "Incentives", "Tips"].map((label) => (
          <View
            key={label}
            style={[ui.row, ui.gap, { justifyContent: "space-between" }]}
          >
            <Text style={ui.text}>{label}</Text>
            <Text style={ui.title}>--</Text>
          </View>
        ))}
      </Card>
      <Button
        title="Back to home"
        onPress={() => router.replace("/home-offline")}
      />
      <Button title="View earnings" outline />
    </Screen>
  );
}
