import { useRouter } from "expo-router";
import { Text } from "react-native";
import BottomNavigation from "../home/components/BottomNavigation";
import Screen, {
  Button,
  Card,
  Items,
  Map,
  Person,
  Place,
  Stats,
  ui,
} from "../home/components/ui";

export default function DeliveryRequestScreen() {
  const router = useRouter();

  return (
    <Screen footer={<BottomNavigation activeTab="Deliveries" />}>
      <Card>
        <Person />
        <Place label="Pick up" />
        <Place label="Customer" />
        <Stats
          items={[
            ["currency-inr", "Est. earnings"],
            ["clock-outline", "Est. time"],
            ["map-marker-distance", "Total distance"],
          ]}
        />
      </Card>
      <Card>
        <Text style={ui.title}>Order information</Text>
        <Text style={ui.text}>Order #--{"\n"}-- items</Text>
        <Items />
      </Card>
      <Map />
      <Button
        title="Accept delivery"
        onPress={() => router.push("/pickup-order")}
      />
      <Button title="Decline" outline />
    </Screen>
  );
}
