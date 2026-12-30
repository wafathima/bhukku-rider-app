import { Text, View } from "react-native";
import { s, ui } from "../home/components/ui";
import { Screen } from "./components/settings";

const sections = [
  [
    "1. Information We Collect",
    "We collect basic details such as your name, phone number, email, location, vehicle and document information to create and manage your rider account.",
  ],
  [
    "2. How We Use Your Information",
    "We use your information to verify your account, assign deliveries, process earnings and improve our services.",
  ],
  [
    "3. Information Sharing",
    "We do not sell your personal data. We only share it with trusted partners when necessary to operate the Bhukku platform.",
  ],
  [
    "4. Your Rights",
    "You can update your information, request data removal or contact our support team for any privacy concerns.",
  ],
];

export default function PrivacyPolicyScreen() {
  const body = [ui.small, { lineHeight: s(17), color: "#292929" }];
  return (
    <Screen title="Privacy Policy">
      <Text style={body}>
        We respect your privacy and are committed to protecting your personal
        information.
      </Text>
      {sections.map(([heading, text]) => (
        <View key={heading} style={{ marginTop: s(22) }}>
          <Text style={[ui.title, { marginBottom: s(8) }]}>{heading}</Text>
          <Text style={body}>{text}</Text>
        </View>
      ))}
    </Screen>
  );
}
