import { useState } from "react";
import { Text } from "react-native";
import {
  Banner,
  IconName,
  Row,
  Screen,
  Toggle,
  ui,
} from "./components/settings";

const general = ["Push Notifications", "Email Notifications"];
const options: [string, string, IconName][] = [
  [
    "Earnings & Payouts",
    "Daily earnings, payout status and payment updates",
    "credit-card-outline",
  ],
  ["Orders", "New orders, updates and cancellation", "package-variant-closed"],
  [
    "Account & Verification",
    "Document verification, account updates and approvals",
    "account-outline",
  ],
  [
    "App Updates",
    "New features, maintenance and important announcements",
    "cog-outline",
  ],
];

export default function NotificationSettingsScreen() {
  const [off, setOff] = useState<Record<string, boolean>>({});
  const toggle = (key: string) => (
    <Toggle
      value={!off[key]}
      onChange={(v) => setOff((p) => ({ ...p, [key]: !v }))}
    />
  );
  return (
    <Screen title="Notification Settings">
      <Banner
        icon="bell-outline"
        text="Choose which updates you want to receive."
      />
      {general.map((title) => (
        <Row key={title} title={title} right={toggle(title)} />
      ))}
      <Text style={ui.section}>Notification Types</Text>
      {options.map(([title, subtitle, icon]) => (
        <Row
          key={title}
          title={title}
          subtitle={subtitle}
          icon={icon}
          right={toggle(title)}
        />
      ))}
    </Screen>
  );
}
