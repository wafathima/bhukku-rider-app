import { useRouter } from "expo-router";
import { Page, Row } from "./components/parts";

export default function AccountVerificationScreen() {
  const router = useRouter();

  return (
    <Page
      title="Account &amp; verification"
      heading="Get help with your account and verification"
    >
      <Row
        title="Account related issue"
        sub="Get help with your account details or access"
        onPress={() => router.push("/account-issues" as never)}
      />
      <Row
        title="Verification Issue"
        sub="Facing issues with account verification?"
        onPress={() => router.push("/verification-issues" as never)}
      />
    </Page>
  );
}
