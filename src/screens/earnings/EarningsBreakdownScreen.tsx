import { useRouter } from "expo-router";
import { Text } from "react-native";
import Screen, { Button, Card, ui } from "../home/components/ui";
import { DateRow, Row, Total } from "./components/parts";

export default function EarningsBreakdownScreen() {
  const router = useRouter();

  return (
    <Screen>
      <DateRow label="Select date" />
      <Total label="Total earnings" />
      <Card>
        <Row label="Delivery earnings" arrow />
        <Row label="Incentives" arrow />
        <Row label="Tips" arrow last />
      </Card>
      <Card>
        <Text style={ui.title}>Delivery transactions</Text>
        {[0, 1, 2, 3, 4].map((i) => (
          <Row
            key={i}
            label="Order #--"
            sub="Time: --  ·  Items: --"
            arrow
            last={i === 4}
          />
        ))}
      </Card>
      <Button
        title="View payout details"
        onPress={() => router.push("/payout-details" as never)}
      />
    </Screen>
  );
}
