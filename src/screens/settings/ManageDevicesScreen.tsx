import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import * as Device from "expo-device";
import { Text, View } from "react-native";
import { s, ui } from "../home/components/ui";
import { Banner, IconName, Screen } from "./components/settings";

function DeviceCard({
  icon,
  title,
  sub,
  current,
}: {
  icon: IconName;
  title: string;
  sub?: string;
  current?: boolean;
}) {
  return (
    <View
      style={[
        ui.card,
        ui.row,
        { gap: s(12), padding: s(14) },
        current && { borderWidth: 1, borderColor: "#6CC24A" },
      ]}
    >
      <Icon name={icon} size={s(22)} color="#1F1F1F" />
      <View style={{ flex: 1, gap: s(4) }}>
        <Text style={ui.title}>{title}</Text>
        {!!sub && <Text style={ui.small}>{sub}</Text>}
      </View>
    </View>
  );
}

export default function ManageDevicesScreen() {
  const system = [Device.osName, Device.osVersion].filter(Boolean).join(" ");
  const details = [Device.modelName, system].filter(Boolean).join(" • ");
  const heading = [ui.title, { marginTop: s(26), marginBottom: s(12) }];

  return (
    <Screen title="Manage Devices">
      <Banner
        icon="cellphone"
        text="View and manage the devices logged in to your account."
      />
      <Text style={heading}>Current Device</Text>
      <DeviceCard current icon="cellphone" title="This Device" sub={details} />
      <Text style={heading}>Other Devices</Text>
      <DeviceCard
        icon="laptop"
        title="No devices to show"
        sub="Other signed-in devices will appear here."
      />
    </Screen>
  );
}
