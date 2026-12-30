import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import Screen, {
    Banner,
    Button,
    Card,
    Code,
    Person,
    Place,
    ui,
} from "../home/components/ui";

export default function ArrivedAtCustomerScreen() {
  const router = useRouter();

  return (
    <Screen>
      <Banner pale icon="clock-outline" text="Arrived at customer" />
      <Card>
        <Person customer />
      </Card>
      <Place label="Customer" />
      <Text style={[ui.text, ui.gap]}>Order Id{"\n"}#--</Text>
      <Code title="Ask customer for delivery code" />
      <View style={{ height: 120 }} />
      <Button
        title="Confirm delivery"
        onPress={() => router.push("/delivery-completed")}
      />
      <Button title="Contact customer" outline />
    </Screen>
  );
}
