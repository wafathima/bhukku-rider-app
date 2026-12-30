import { useRouter } from "expo-router";
import { Text } from "react-native";
import { ui } from "../home/components/ui";
import { Page, Row } from "./components/parts";

const options = {
  account: [
    [
      "Login & Account Access",
      "Can’t log in, OTP not received, or account access issue",
    ],
    ["Account Activation", "Help with account approval or activation"],
    [
      "Account Suspension",
      "Facing issues with a suspended or deactivated account",
    ],
  ],
  verification: [
    ["Verification Pending", "Verification is taking longer than expected"],
    ["Verification Rejected", "Verification was rejected"],
    ["Verification Update", "Updated documents, but the status is not changed"],
  ],
};

export default function SupportIssueListScreen({
  category,
}: {
  category: "account" | "verification";
}) {
  const router = useRouter();

  return (
    <Page
      title={category === "account" ? "Account Issue" : "Verification Issue"}
      heading="Facing an issue with your account?"
      text="Let us know the problem and we’ll help you resolve it."
    >
      <Text style={[ui.title, ui.gap]}>Select the issue</Text>
      {options[category].map(([title, sub]) => (
        <Row
          key={title}
          title={title}
          sub={sub}
          onPress={() =>
            router.push({
              pathname: "/report-issue",
              params: { issueType: title, issueCategory: category },
            } as never)
          }
        />
      ))}
    </Page>
  );
}
