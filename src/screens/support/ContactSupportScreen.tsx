import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { s, ui } from "../home/components/ui";
import { Page, Row } from "./components/parts";

export default function ContactSupportScreen() {
  const router = useRouter();

  return (
    <Page
      title="Contact Support"
      heading="Need Assistance?"
      text="Get in touch with our support team. We're here to help you."
    >
      <Text style={[ui.title, { fontSize: s(13), marginTop: s(12) }]}>
        Choose a contact option
      </Text>

      {/* Chat Support */}
      <Row
        icon="message-text-outline"
        title="Chat with Support"
        sub="Get instant help from our team"
        onPress={() => router.push("/chat-support" as never)}
      />

      {/* Call Support */}
      <Row
        icon="phone-outline"
        title="Call Support"
        sub="Talk to our support team"
        onPress={() => router.push("/call-support" as never)}
      />

      {/* Email Support */}
      <Row
        icon="email-outline"
        title="Email Support"
        sub="Send us your issue or query"
        onPress={() => router.push("/email-support" as never)}
      />

      {/* Support Hours */}
      <View
        style={[
          ui.card,
          ui.row,
          {
            marginTop: s(45),
            backgroundColor: "#FFF0CE",
            justifyContent: "center",
            gap: s(12),
            minHeight: s(65),
          },
        ]}
      >
        <Icon name="clock-outline" size={s(25)} color="#292929" />

        <View style={{ gap: s(3) }}>
          <Text style={[ui.title, { fontSize: s(12) }]}>Support Hours</Text>

          <Text style={ui.small}>Mon - Sun, 9:00 AM - 9:00 PM</Text>
        </View>
      </View>
    </Page>
  );
}
