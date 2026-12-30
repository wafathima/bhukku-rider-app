import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import Constants from "expo-constants";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import BottomNavigation from "../home/components/BottomNavigation";
import { s } from "../home/components/ui";
import { IconName, Row, Screen, ui } from "./components/settings";

const version = Constants.expoConfig?.version;
const items: [string, string, IconName, string][] = [
  [
    "Notifications",
    "Manage order, earning and app alerts",
    "bell-outline",
    "/notification-settings",
  ],
  [
    "Privacy & Security",
    "Control your data and account access",
    "lock-outline",
    "/privacy-security",
  ],
  [
    "Change Password",
    "Update your account password",
    "key-outline",
    "/change-password",
  ],
  [
    "App Permissions",
    "Manage location, camera and other access",
    "cellphone",
    "/app-permissions",
  ],
  [
    "App Information",
    version ? `Version ${version}` : "Application details",
    "information-outline",
    "/app-information",
  ],
];

export default function SettingsScreen() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  const logout = () => {
    setVisible(false);
    Alert.alert(
      "Logout unavailable",
      "Logout will work once the backend is connected.",
    );
  };

  return (
    <Screen
      title="Settings"
      footer={
        <View>
          <Pressable style={styles.logout} onPress={() => setVisible(true)}>
            <Icon name="logout" size={s(15)} color="#D00000" />
            <Text style={[ui.title, styles.red]}>Log out</Text>
          </Pressable>
          <BottomNavigation activeTab="Profile" />
        </View>
      }
    >
      {items.map(([title, subtitle, icon, route]) => (
        <Row
          key={route}
          title={title}
          subtitle={subtitle}
          icon={icon}
          onPress={() => router.push(route as never)}
        />
      ))}
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <View style={styles.handle} />
            <Text style={styles.heading}>Log Out?</Text>
            <Text style={styles.message}>
              Are you sure you want to log out of your account?
            </Text>
            <View style={{ flexDirection: "row", gap: s(10) }}>
              <Pressable
                style={styles.button}
                onPress={() => setVisible(false)}
              >
                <Text style={styles.cancel}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.danger]}
                onPress={logout}
              >
                <Text style={[ui.title, styles.red]}>Log Out</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  logout: {
    height: s(36),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(6),
    borderWidth: 1,
    borderColor: "#E53935",
    borderRadius: s(7),
    backgroundColor: "#FCE4E4",
    marginHorizontal: s(14),
    marginBottom: s(14),
  },
  red: { color: "#D00000" },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  sheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: s(22),
    borderTopRightRadius: s(22),
    padding: s(20),
    paddingBottom: s(28),
  },
  handle: {
    alignSelf: "center",
    width: s(32),
    height: s(4),
    borderRadius: s(2),
    backgroundColor: "#DDDDDD",
    marginBottom: s(18),
  },
  heading: {
    textAlign: "center",
    fontSize: s(15),
    fontWeight: "700",
    color: "#B83B3B",
  },
  message: {
    textAlign: "center",
    fontSize: s(10),
    color: "#888888",
    marginTop: s(9),
    marginBottom: s(20),
    paddingHorizontal: s(30),
  },
  button: {
    flex: 1,
    height: s(36),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: s(7),
  },
  danger: { backgroundColor: "#FCE7E7", borderColor: "#E9A0A0" },
  cancel: { fontSize: s(11), fontWeight: "600", color: "#444444" },
});
