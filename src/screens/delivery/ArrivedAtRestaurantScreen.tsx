import { useRouter } from "expo-router";
import { Text } from "react-native";
import Screen, {
  Banner,
  Button,
  Card,
  Code,
  Items,
  Map,
  Person,
  Place,
  ui,
} from "../home/components/ui";

export default function ArrivedAtRestaurantScreen() {
  const router = useRouter();

  return (
    <Screen>
      <Banner pale icon="clock-outline" text="Arrived at restaurant" />
      <Card>
        <Person />
        <Place label="Pick up" />
        <Text style={[ui.text, ui.gap]}>Order Id{"\n"}#--</Text>
        <Card>
          <Text style={ui.title}>Order details</Text>
          <Items />
        </Card>
      </Card>
      <Code title="Verify pick up code" />
      <Map />
      <Button
        title="Confirm pick up"
        onPress={() => router.push("/order-picked-up")}
      />
      <Button title="Contact restaurant" outline />
    </Screen>
  );
}
