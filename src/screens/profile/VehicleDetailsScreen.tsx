import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { Alert, Image, Text, View } from "react-native";
import { Button, s, ui } from "../home/components/ui";
import { Item, Plain } from "./components/parts";

export default function VehicleDetailsScreen() {
  return (
    <Plain>
      <Image
        source={require("../../../assets/images/rider-illustration2.png")}
        style={{ width: "100%", height: s(150), marginBottom: s(8) }}
        resizeMode="contain"
      />
      <Item icon="motorbike" label="Vehicle type" arrow={false} />
      <Item icon="information-outline" label="Vehicle number" />
      <Item icon="car-outline" label="Vehicle model" />
      <Item icon="shield-check-outline" label="Registration status" />
      <View style={[ui.card, ui.row, { backgroundColor: "#FDF0CF" }]}>
        <Icon
          name="shield-check-outline"
          size={s(26)}
          color="#E5B53F"
          style={ui.lead}
        />
        <Text style={ui.bannerText}>Verification status: --</Text>
      </View>
      <View style={ui.gap}>
        <Button
          title="Edit vehicle details"
          onPress={() =>
            Alert.alert(
              "Edit vehicle details",
              "Editing will be connected later.",
            )
          }
        />
      </View>
    </Plain>
  );
}
