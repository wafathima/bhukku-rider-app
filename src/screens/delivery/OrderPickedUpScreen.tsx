import { useRouter } from "expo-router";
import { Text } from "react-native";
import Screen, {
  Banner,
  Button,
  Card,
  Map,
  Person,
  Place,
  Stats,
  ui,
} from "../home/components/ui";

export default function OrderPickedUpScreen() {
  const router = useRouter();

  return (
    <Screen>
      <Banner icon="check" text="Order picked up" />
      <Card>
        <Person customer />
      </Card>
      <Place label="Customer" />
      <Text style={[ui.text, ui.gap]}>Order Id{"\n"}#--</Text>
      <Stats
        items={[
          ["clock-outline", "Est. time"],
          ["map-marker-distance", "Est. distance"],
          ["currency-inr", "Earnings"],
        ]}
      />
      <Map />
      {/* Demo link to the next screen until navigation is integrated */}
      <Button
        title="Navigate to customer"
        onPress={() => router.push("/arrived-at-customer")}
      />
      <Button title="Call customer" outline />
    </Screen>
  );
}
