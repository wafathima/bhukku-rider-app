import { useRouter } from "expo-router";
import { Text } from "react-native";
import { ui } from "../home/components/ui";
import { Page, Row } from "./components/parts";

export default function DeliveryIssuesScreen() {
  const router = useRouter();

  return (
    <Page
      title="Delivery Issues"
      heading="Facing a delivery issue?"
      text="Report problems related to pickup, delivery or orders."
    >
      <Text style={[ui.title, ui.gap]}>Issue Type</Text>
      {[
        "Order not received at pickup",
        "Unable to deliver to customer",
        "Order cancelled",
        "Incorrect order details",
        "Other delivery issue",
      ].map((issue) => (
        <Row
          key={issue}
          title={issue}
          arrow="chevron-down"
          onPress={() =>
            router.push({
              pathname: "/report-issue",
              params: { issueType: issue },
            } as never)
          }
        />
      ))}
    </Page>
  );
}
