import { useRouter } from "expo-router";
import { IconName, Row, Screen } from "./components/settings";

const items: [string, string, IconName, string][] = [
  [
    "Privacy Policy",
    "Read our privacy policy",
    "file-document-outline",
    "/privacy-policy",
  ],
  [
    "Terms & Conditions",
    "Read our terms and conditions",
    "calendar-text-outline",
    "/terms-conditions",
  ],
  [
    "Data Collection Information",
    "Know what data we collect and how we use it",
    "database-outline",
    "/data-collection",
  ],
];

export default function DataPrivacyScreen() {
  const router = useRouter();
  return (
    <Screen title="Data & Privacy">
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
