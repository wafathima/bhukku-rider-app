import { useRouter } from "expo-router";
import { Page, Row } from "./components/parts";

export default function HelpSupportScreen() {
  const router = useRouter();

  return (
    <Page
      title="Help &amp; Support"
      heading="Need assistance?"
      text="We’re here to help you anytime."
    >
      <Row
        icon="help-circle-outline"
        title="FAQs"
        sub="Find answers to common questions"
        onPress={() => router.push("/faqs" as never)}
      />
      <Row
        icon="moped-outline"
        title="Delivery Issues"
        sub="Report issues with pickup or delivery"
        onPress={() => router.push("/delivery-issues" as never)}
      />
      <Row
        icon="account-outline"
        title="Account &amp; Verification"
        sub="Update account details or verification"
        onPress={() => router.push("/account-verification" as never)}
      />
      <Row
        icon="message-text-outline"
        title="Contact Support"
        sub="Chat or raise a support request"
        onPress={() => router.push("/contact-support" as never)}
      />
    </Page>
  );
}
