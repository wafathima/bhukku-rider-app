import { useRouter } from "expo-router";
import { Text } from "react-native";
import Screen, { Card, ui } from "../home/components/ui";
import { Bars, DateRow, Row, Total } from "./components/parts";

export default function WeeklyEarningsScreen() {
  const router = useRouter();

  return (
    <Screen>
      <DateRow label="Select week" />
      <Total label="Total weekly earnings" />
      <Text style={[ui.title, ui.gap]}>
        Tap a day to view earnings breakdown
      </Text>
      <Bars color="#FFD16A" />
      <Card>
        <Text style={ui.title}>Daily earnings</Text>
        {[
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ].map((day, i) => (
          <Row
            key={day}
            label={day}
            arrow
            last={i === 6}
            onPress={() => router.push("/earnings-breakdown" as never)}
          />
        ))}
      </Card>
    </Screen>
  );
}
