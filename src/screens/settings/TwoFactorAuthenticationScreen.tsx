import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import {
  Banner,
  IconName,
  Row,
  Screen,
  Toggle,
  ui,
} from "./components/settings";

const methods: [string, string, IconName][] = [
  [
    "Email",
    "Get a verification code at your registered email",
    "email-outline",
  ],
  [
    "SMS",
    "Get a verification code by SMS at your registered number",
    "message-text-outline",
  ],
];

export default function TwoFactorAuthenticationScreen() {
  const [enabled, setEnabled] = useState(false);
  const [method, setMethod] = useState("Email");
  return (
    <Screen title="Two-Factor Authentication">
      <Banner
        icon="shield-check-outline"
        text="Add an extra layer of security to your account."
      />
      <Row
        title="Two-Factor Authentication (2FA)"
        subtitle="Require a verification code in addition to your password when you log in."
        right={<Toggle value={enabled} onChange={setEnabled} />}
      />
      <Text style={ui.section}>Verification Method</Text>
      {methods.map(([title, subtitle, icon]) => (
        <Pressable
          key={title}
          disabled={!enabled}
          onPress={() => setMethod(title)}
          style={[
            ui.card,
            method === title && { backgroundColor: "#FFF0CC" },
            !enabled && { opacity: 0.45 },
          ]}
        >
          <Icon
            name={method === title ? "radiobox-marked" : "radiobox-blank"}
            size={18}
            color="#292929"
          />
          <Icon name={icon} size={20} color="#D9AC40" />
          <View style={ui.flex}>
            <Text style={ui.title}>{title}</Text>
            <Text style={ui.subtitle}>{subtitle}</Text>
          </View>
        </Pressable>
      ))}
    </Screen>
  );
}
