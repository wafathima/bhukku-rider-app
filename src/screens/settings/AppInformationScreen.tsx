import Constants from "expo-constants";
import { Text, View } from "react-native";
import { Card, s, ui } from "../home/components/ui";
import { Screen } from "./components/settings";

export default function AppInformationScreen() {
  const items = [
    ["App version", `v${Constants.expoConfig?.version ?? "1.2.0"}`],
    ["Last Updated", "Dec 20, 2026"], // change this with each release
    ["Platform", "Android & iOS"],
    ["Developer", "Bhukku"],
  ];

  return (
    <Screen title="App Information">
      <Card>
        {items.map(([label, value], index) => (
          <View
            key={label}
            style={[
              ui.row,
              { justifyContent: "space-between", paddingVertical: s(10) },
              index < items.length - 1 && {
                borderBottomWidth: 1,
                borderBottomColor: "#EDE8D8",
              },
            ]}
          >
            <Text style={ui.title}>{label}</Text>
            <Text style={ui.small}>{value}</Text>
          </View>
        ))}
      </Card>
    </Screen>
  );
}
