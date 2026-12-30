import { useRouter } from "expo-router";
import { IconName, Row, Screen } from "./components/settings";

const items: [string, string, IconName, string][] = [
  [
    "Two-Factor Authentication",
    "Add an extra layer of security",
    "shield-check-outline",
    "/two-factor-authentication",
  ],
  [
    "Data & Privacy",
    "View our privacy policy and terms",
    "database-outline",
    "/data-privacy",
  ],
  [
    "Manage Devices",
    "View and manage devices logged in to your account",
    "cellphone",
    "/manage-devices",
  ],
];

export default function PrivacySecurityScreen() {
  const router = useRouter();
  return (
    <Screen title="Privacy & Security">
      {items.map(([title, subtitle, icon, route]) => (
        <Row
          key={route}
          title={title}
          subtitle={subtitle}
          icon={icon}
          onPress={() => router.push(route as never)}
        />
      ))}
    </Screen>
  );
}
