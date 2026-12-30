import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useCallback, useEffect, useState } from "react";
import { Alert, AppState, Linking } from "react-native";
import { IconName, Row, Screen, Toggle } from "./components/settings";

const apis = {
  location: [
    Location.getForegroundPermissionsAsync,
    Location.requestForegroundPermissionsAsync,
  ],
  camera: [
    ImagePicker.getCameraPermissionsAsync,
    ImagePicker.requestCameraPermissionsAsync,
  ],
  photos: [
    ImagePicker.getMediaLibraryPermissionsAsync,
    ImagePicker.requestMediaLibraryPermissionsAsync,
  ],
} as const;
type Key = keyof typeof apis;

const items: [Key | "phone", string, string, IconName][] = [
  [
    "location",
    "Location",
    "Allow access to your location to receive and deliver orders.",
    "map-marker-outline",
  ],
  [
    "camera",
    "Camera",
    "Allow access to take photos for verification (e.g. documents, delivery proof).",
    "camera-outline",
  ],
  [
    "photos",
    "Photos & Media",
    "Allow access to upload and save images (e.g. documents).",
    "image-outline",
  ],
  [
    "phone",
    "Phone",
    "Allow access to manage calls with customers and support.",
    "phone-outline",
  ],
];

export default function AppPermissionsScreen() {
  const [granted, setGranted] = useState<Record<string, boolean>>({});

  const refresh = useCallback(async () => {
    try {
      const keys = Object.keys(apis) as Key[];
      const results = await Promise.all(keys.map((k) => apis[k][0]()));
      setGranted(
        Object.fromEntries(keys.map((k, i) => [k, results[i].granted])),
      );
    } catch {
      Alert.alert("Permission status", "Unable to read device permissions.");
    }
  }, []);

  useEffect(() => {
    refresh();
    const sub = AppState.addEventListener(
      "change",
      (state) => state === "active" && refresh(),
    );
    return () => sub.remove();
  }, [refresh]);

  const openSettings = (message: string) =>
    Alert.alert("Manage permission", message, [
      { text: "Cancel", style: "cancel" },
      { text: "Open Settings", onPress: () => Linking.openSettings() },
    ]);

  const change = async (key: Key | "phone", value: boolean) => {
    if (key === "phone")
      return Alert.alert("Phone", "Phone access is not set up in the app yet.");
    if (!value)
      return openSettings("To turn this off, open your device settings.");
    try {
      const result = await apis[key][1]();
      setGranted((p) => ({ ...p, [key]: result.granted }));
      if (!result.granted)
        openSettings("You can allow this in your device settings.");
    } catch {
      Alert.alert("Error", "Unable to update this permission.");
    }
  };

  return (
    <Screen title="App Permissions">
      {items.map(([key, title, text, icon]) => (
        <Row
          key={key}
          title={title}
          subtitle={text}
          icon={icon}
          right={
            <Toggle value={!!granted[key]} onChange={(v) => change(key, v)} />
          }
        />
      ))}
    </Screen>
  );
}
