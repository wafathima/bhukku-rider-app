import { Text, View } from "react-native";
import { s, ui } from "../home/components/ui";
import { Screen } from "./components/settings";

const sections = [
  [
    "1. Use of the App",
    "The Bhukku Rider App is for registered delivery partners to receive and complete delivery orders.",
  ],
  [
    "2. Rider Responsibilities",
    "You agree to deliver orders safely, on time and in accordance with our guidelines.",
  ],
  [
    "3. Earnings & Payments",
    "Earnings, incentives and payouts will be processed as per the app’s policies and may be updated from time to time.",
  ],
  [
    "4. Account & Conduct",
    "You are responsible for maintaining the security of your account and agreeing to use the app in a fair and lawful manner.",
  ],
];

export default function TermsConditionsScreen() {
  const body = [ui.small, { lineHeight: s(17), color: "#292929" }];
  return (
    <Screen title="Terms &amp; conditions">
      <Text style={body}>
        Please read and understand the terms and conditions before using the
        Bhukku Rider App. By using the app, you agree to follow these terms and
        guidelines.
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
