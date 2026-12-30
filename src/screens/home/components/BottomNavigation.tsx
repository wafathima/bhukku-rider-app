import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const tabs = [
  { label: "Home", icon: "home", route: "/home-offline" },
  { label: "Deliveries", icon: "package", route: "/delivery-request" },
  { label: "Earnings", icon: "dollar-sign", route: "/earnings" },
  { label: "Profile", icon: "user", route: "/profile" },
] as const;

type Props = {
  activeTab?: "Home" | "Deliveries" | "Earnings" | "Profile";
};

export default function BottomNavigation({ activeTab = "Home" }: Props) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const active = activeTab === tab.label;
        const color = active ? "#F5B800" : "#777777";

        return (
          <Pressable
            style={styles.tab}
            key={tab.label}
            onPress={() => router.push(tab.route as never)}
          >
            <Feather name={tab.icon} size={20} color={color} />
            <Text style={[styles.label, { color }]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingTop: 12,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: "#F0EEE8",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  label: {
    fontSize: 10,
    fontWeight: "500",
  },
});
