import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import BottomNavigation from "../home/components/BottomNavigation";
import Screen, { s, ui } from "../home/components/ui";
import { Avatar, Item } from "./components/parts";

export default function ProfileScreen() {
  const router = useRouter();
  const center = { textAlign: "center" } as const;

  return (
    <Screen footer={<BottomNavigation activeTab="Profile" />}>
      <Avatar />
      <Text style={[ui.title, center]}>--</Text>
      <Text style={[ui.small, center]}>Phone: --</Text>
      <Text style={[ui.small, center]}>★ -- (-- deliveries)</Text>
      <View style={[ui.row, ui.gap, { justifyContent: "space-between" }]}>
        <Text style={ui.title}>Profile completion</Text>
        <Text style={ui.title}>--</Text>
      </View>
      <View
        style={{
          height: s(4),
          marginVertical: s(6),
          backgroundColor: "#EDE8D8",
        }}
      />
      <Item
        icon="information-outline"
        title="Personal Information"
        sub="Name, contact, email, address"
        onPress={() => router.push("/personal-information" as never)}
      />
      <Item
        icon="car-outline"
        title="Vehicle details"
        sub="Bike, number, model"
        onPress={() => router.push("/vehicle-details" as never)}
      />
      <Item
        icon="file-document-outline"
        title="Documents"
        sub="ID proofs, verification"
        onPress={() => router.push("/documents" as never)}
      />
      <Item
        icon="bank-outline"
        title="Bank &amp; payments"
        sub="Account, payouts"
        onPress={() => router.push("/bank-payments" as never)}
      />
      <Item
        icon="cog-outline"
        title="Settings"
        sub="App preferences, notifications"
        onPress={() => router.push("/settings" as never)}
      />
      <Item
        icon="help-circle-outline"
        title="Help &amp; support"
        sub="Get help, contact support"
        onPress={() => router.push("/help-support" as never)}
      />
    </Screen>
  );
}
