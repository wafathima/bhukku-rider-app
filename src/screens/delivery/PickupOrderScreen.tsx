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

export default function PickupOrderScreen() {
  const router = useRouter();

  return (
    <Screen>
      <Banner icon="check" text="Order accepted" />
      <Card>
        <Person />
        <Place label="Pick up" />
        <Place label="Customer" />
        <Stats
          items={[
            ["currency-inr", "Est. earnings"],
            ["clock-outline", "Est. time"],
          ]}
        />
      </Card>
      <Map />
      <Card>
        <Text style={ui.text}>Order #--{"\n"}-- items</Text>
      </Card>
      {/* Demo link to the next screen until navigation is integrated */}
      <Button
        title="Navigate to restaurant"
        onPress={() => router.push("/arrived-at-restaurant")}
      />
      <Button title="Call restaurant" outline />
    </Screen>
  );
}
