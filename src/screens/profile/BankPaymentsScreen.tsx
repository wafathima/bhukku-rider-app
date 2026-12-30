import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { Alert, Text, View } from "react-native";
import { Button, Card, s, ui } from "../home/components/ui";
import { Plain } from "./components/parts";

export default function BankPaymentsScreen() {
  const field = (label: string) => (
    <View key={label} style={ui.gap}>
      <Text style={ui.small}>{label}</Text>
      <Text style={ui.title}>--</Text>
    </View>
  );

  return (
    <Plain title="Bank &amp; Payments">
      <Card>
        <View style={ui.row}>
          <Icon
            name="bank-outline"
            size={s(34)}
            color="#1F1F1F"
            style={ui.lead}
          />
          <View>
            <Text style={[ui.title, { fontSize: s(16) }]}>Bank Account</Text>
            <Text style={ui.bannerText}>Status: --</Text>
          </View>
        </View>
        {["Account holder name", "Account number", "IFSC code"].map(field)}
      </Card>
      <Card>
        <Text style={[ui.title, { fontSize: s(16) }]}>Payment Settings</Text>
        {["Payout schedule", "Payment method"].map(field)}
      </Card>
      <View style={[ui.card, ui.row, { backgroundColor: "#FDF0CF" }]}>
        <Icon
          name="shield-check-outline"
          size={s(26)}
          color="#E5B53F"
          style={ui.lead}
        />
        <Text style={[ui.bannerText, { flex: 1 }]}>
          Your earnings will be securely transferred to your bank account.
        </Text>
      </View>
      <View style={ui.gap}>
        <Button
          title="Update Bank Details"
          onPress={() =>
            Alert.alert(
              "Update Bank Details",
              "Editing will be available once the backend is connected.",
            )
          }
        />
      </View>
    </Plain>
  );
}
