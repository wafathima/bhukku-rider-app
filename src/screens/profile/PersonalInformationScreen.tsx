import { Alert, Text, View } from "react-native";
import Screen, { Button, s, ui } from "../home/components/ui";
import { Avatar, IconName, Item } from "./components/parts";

export default function PersonalInformationScreen() {
  const fields: [IconName, string][] = [
    ["account-outline", "Full name"],
    ["phone-outline", "Phone number"],
    ["email-outline", "Email"],
    ["calendar-blank-outline", "Date of birth"],
    ["map-marker-outline", "Address"],
  ];
  const edit = () =>
    Alert.alert(
      "Edit information",
      "Editing will be connected with the backend.",
    );

  return (
    <Screen>
      <Avatar />
      <Text style={[ui.title, { textAlign: "center", marginBottom: s(24) }]}>
        Change photo
      </Text>
      {fields.map(([icon, label]) => (
        <Item key={label} icon={icon} label={label} onPress={edit} />
      ))}
      <View style={{ height: s(30) }} />
      <Button title="Edit information" onPress={edit} />
    </Screen>
  );
}
