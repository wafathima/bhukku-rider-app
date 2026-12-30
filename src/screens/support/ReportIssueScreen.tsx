import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Image, Pressable, Text, TextInput, View } from "react-native";
import { Button, s, ui } from "../home/components/ui";
import { Page } from "./components/parts";

// Not in the Figma frame. Change to true to show the screenshot upload again.
const SHOW_SCREENSHOT = false;

const options = {
  delivery: [
    "Order not received at pickup",
    "Unable to deliver to customer",
    "Order cancelled",
    "Incorrect order details",
    "Other delivery issue",
  ],
  account: [
    "Login & Account Access",
    "Account Activation",
    "Account Suspension",
  ],
  verification: [
    "Verification Pending",
    "Verification Rejected",
    "Verification Update",
  ],
};

export default function ReportIssueScreen() {
  const params = useLocalSearchParams<{
    issueType?: string;
    issueCategory?: string;
  }>();
  const category =
    params.issueCategory === "account" ||
    params.issueCategory === "verification"
      ? params.issueCategory
      : "delivery";
  const [issue, setIssue] = useState(params.issueType ?? "");
  const [orderId, setOrderId] = useState("");
  const [description, setDescription] = useState("");
  const [show, setShow] = useState(false);
  const [screenshot, setScreenshot] = useState<string | null>(null);

  const label = [ui.title, ui.gap, { marginBottom: s(8) }];
  const box = {
    borderWidth: 1,
    borderColor: "#F0ECD9",
    borderRadius: s(7),
    padding: s(11),
    marginBottom: s(4),
  };

  const pickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted)
        return Alert.alert(
          "Permission required",
          "Please allow gallery access.",
        );
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        quality: 0.8,
      });
      if (result.canceled) return;
      const asset = result.assets[0];
      if ((asset.fileSize ?? 0) > 5 * 1024 * 1024)
        return Alert.alert(
          "File too large",
          "Please select an image smaller than 5 MB.",
        );
      setScreenshot(asset.uri);
    } catch {
      Alert.alert("Error", "Unable to open your image gallery.");
    }
  };

  const submit = () => {
    if (!issue) return Alert.alert("Required", "Please select an issue type.");
    if (category === "delivery" && !orderId.trim())
      return Alert.alert("Required", "Please enter your Order ID.");
    if (!description.trim())
      return Alert.alert("Required", "Please describe your issue.");
    Alert.alert(
      "Form completed",
      "Submission will be available when the backend is integrated.",
    );
  };

  return (
    <Page
      title="Report an Issue"
      heading={
        category === "delivery"
          ? "Facing a delivery issue?"
          : "How can we help you?"
      }
      text="Tell us about the problem and we’ll help you resolve it."
    >
      <Text style={label}>Issue Type</Text>
      <Pressable style={[box, ui.row]} onPress={() => setShow(!show)}>
        <Text style={[ui.text, { flex: 1 }]}>
          {issue || "Select issue type"}
        </Text>
        <Icon
          name={show ? "chevron-up" : "chevron-down"}
          size={s(20)}
          color="#1F1F1F"
        />
      </Pressable>
      {show &&
        options[category].map((item) => (
          <Pressable
            key={item}
            style={box}
            onPress={() => {
              setIssue(item);
              setShow(false);
            }}
          >
            <Text style={ui.text}>{item}</Text>
          </Pressable>
        ))}

      {category === "delivery" && (
        <>
          <Text style={label}>Order ID</Text>
          <TextInput
            style={[box, ui.text]}
            placeholder="Enter Order ID"
            placeholderTextColor="#999"
            value={orderId}
            onChangeText={setOrderId}
            autoCapitalize="characters"
          />
        </>
      )}

      <Text style={label}>Describe the Issue</Text>
      <TextInput
        style={[box, ui.text, { height: s(105) }]}
        placeholder="Explain the issue in detail..."
        placeholderTextColor="#999"
        value={description}
        onChangeText={setDescription}
        multiline
        textAlignVertical="top"
        maxLength={500}
      />
      <Text style={[ui.small, { textAlign: "right" }]}>
        {description.length}/500
      </Text>

      {/* Add Screenshot */}
      <View style={{ marginTop: s(18) }}>
        <Text style={label}>
          Add Screenshot <Text style={{ color: "#888888" }}>(Optional)</Text>
        </Text>

        <Pressable
          onPress={pickImage}
          style={{
            minHeight: s(90),
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            gap: s(12),
            borderRadius: s(8),
          }}
        >
          {screenshot ? (
            <View style={{ alignItems: "center", gap: s(8) }}>
              <Image
                source={{ uri: screenshot }}
                style={{
                  width: s(110),
                  height: s(75),
                  borderRadius: s(8),
                }}
                resizeMode="cover"
              />

              <Text style={ui.small}>Tap to change screenshot</Text>

              <Pressable onPress={() => setScreenshot(null)}>
                <Text style={{ color: "#D9534F", fontSize: s(11) }}>
                  Remove screenshot
                </Text>
              </Pressable>
            </View>
          ) : (
            <>
              <Icon name="image-plus-outline" size={s(32)} color="#64748B" />

              <View style={{ gap: s(3) }}>
                <Text style={[ui.title, { fontSize: s(12) }]}>
                  Upload Screenshot
                </Text>

                <Text style={ui.small}>PNG, JPG up to 5 MB</Text>
              </View>
            </>
          )}
        </Pressable>
      </View>

      <View style={{ marginTop: s(90) }}>
        <Button title="Submit" onPress={submit} />
      </View>
    </Page>
  );
}
