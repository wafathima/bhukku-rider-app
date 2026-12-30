import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { s, ui } from "../home/components/ui";
import { Page } from "./components/parts";

const faqs = [
  [
    "How do I start accepting delivery requests?",
    "Go online from the home screen. You’ll start receiving delivery requests based on your location.",
  ],
  [
    "How can I check my daily earnings?",
    "Go to the Earnings section to view your daily earnings, completed deliveries and payout history.",
  ],
  [
    "When will I receive my payout?",
    "Your earnings will be transferred according to the payout schedule configured for your account. You can check your payout history in the Earnings section.",
  ],
  [
    "What should I do if an order is cancelled?",
    "If an order is cancelled, follow the instructions shown in the app. If you need assistance, contact support through the Help & Support section.",
  ],
  [
    "How can I update my bank details?",
    "Go to Profile, open your bank account details and select Edit to update your information. Changes may require verification.",
  ],
];

export default function FAQsScreen() {
  const [open, setOpen] = useState(0);

  return (
    <Page
      title="FAQs"
      heading="Frequently Asked Questions"
      text="Find quick answers to common questions about your account, deliveries, earnings and more."
    >
      {faqs.map(([question, answer], i) => (
        <Pressable
          key={question}
          style={[ui.card, { marginTop: s(10) }]}
          onPress={() => setOpen(open === i ? -1 : i)}
        >
          <View style={ui.row}>
            <Text style={[ui.title, { flex: 1, fontSize: s(12) }]}>
              {question}
            </Text>
            <Icon
              name={open === i ? "chevron-up" : "chevron-down"}
              size={s(20)}
              color="#1F1F1F"
            />
          </View>
          {open === i && (
            <Text style={[ui.small, ui.gap, { lineHeight: s(16) }]}>
              {answer}
            </Text>
          )}
        </Pressable>
      ))}
    </Page>
  );
}
