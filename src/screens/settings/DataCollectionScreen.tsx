import { Text, View } from "react-native";
import { s, ui } from "../home/components/ui";
import { Screen } from "./components/settings";

const items = [
  ["Personal Information", "Name, phone number, email and profile details."],
  ["Location Data", "Your real-time location to assign and track deliveries."],
  [
    "Vehicle & Documents",
    "Vehicle details and required documents for verification.",
  ],
  [
    "Usage & App Data",
    "App activities, device information and performance data to improve our services.",
  ],
];

export default function DataCollectionScreen() {
  return (
    <Screen title="Data Collection Information">
      <Text
        style={[
          ui.small,
          { lineHeight: s(17), color: "#292929", marginBottom: s(24) },
        ]}
      >
        Here’s what data we collect and how we use it on the Bhukku Rider App.
      </Text>
      {items.map(([title, text]) => (
        <View
          key={title}
          style={[ui.card, { padding: s(14), marginBottom: s(12) }]}
        >
          <Text style={[ui.title, { marginBottom: s(6) }]}>{title}</Text>
          <Text style={[ui.small, { lineHeight: s(16) }]}>{text}</Text>
        </View>
      ))}
    </Screen>
  );
}
