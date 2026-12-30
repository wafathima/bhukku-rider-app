import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { Banner, Button, Card, s, ui } from "../home/components/ui";
import { IconName, Plain } from "./components/parts";

export default function DocumentsScreen() {
  const [updated, setUpdated] = useState(false);
  const docs: [IconName, string][] = [
    ["card-account-details-outline", "Driving license"],
    ["file-edit-outline", "Vehicle registration"],
    ["file-edit-outline", "Vehicle insurance"],
    ["check-decagram-outline", "Aadhaar / ID proof"],
  ];

  if (updated) {
    return (
      <Pressable
        style={{
          flex: 1,
          justifyContent: "center",
          padding: s(14),
          backgroundColor: "#CCCCCC",
        }}
        onPress={() => setUpdated(false)}
      >
        <View
          style={{
            alignItems: "center",
            paddingTop: s(36),
            paddingBottom: s(40),
            backgroundColor: "#FAF8EA",
            borderRadius: s(8),
          }}
        >
          <View
            style={{
              width: s(49),
              height: s(49),
              borderRadius: s(6),
              backgroundColor: "#FFD16A",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="check-bold" size={s(34)} color="#FFFFFF" />
          </View>

          <Text
            style={{
              marginTop: s(24),
              fontSize: s(20),
              fontWeight: "700",
              color: "#1F1F1F",
            }}
          >
            Documents updated!
          </Text>

          <Text
            style={{
              marginTop: s(16),
              fontSize: s(14),
              lineHeight: s(21),
              color: "#1F1F1F",
              textAlign: "center",
            }}
          >
            Your documents have been{"\n"}updated successfully.
          </Text>
        </View>
      </Pressable>
    );
  }

  return (
    <Plain>
      <Banner icon="check" text="Verification status: --" />
      {docs.map(([icon, title]) => (
        <Card key={title}>
          <View style={[ui.row, { alignItems: "flex-start" }]}>
            <Icon name={icon} size={s(28)} color="#1F1F1F" style={ui.lead} />
            <View>
              <Text style={ui.small}>{title}</Text>
              <Text style={ui.bannerText}>Status: --</Text>
              <Text style={ui.small}>Valid till: --</Text>
            </View>
          </View>
          <View style={[ui.row, { justifyContent: "flex-end", gap: s(8) }]}>
            {["View", "Update"].map((action) => (
              <View key={action} style={{ width: s(72) }}>
                <Button
                  title={action}
                  outline={action === "Update"}
                  onPress={() =>
                    Alert.alert(
                      title,
                      "This will work once document files are connected.",
                    )
                  }
                />
              </View>
            ))}
          </View>
        </Card>
      ))}
      <Text style={[ui.small, ui.gap, { textAlign: "center" }]}>
        Your documents are securely stored
      </Text>
      {/* Demo only: backend should show the success screen after a real upload */}
      <Button title="Update documents" onPress={() => setUpdated(true)} />
    </Plain>
  );
}
