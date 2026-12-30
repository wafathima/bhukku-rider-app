import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ReactNode } from "react";
import { Pressable, ScrollView, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { s, ui } from "../../home/components/ui";

export type IconName = keyof typeof Icon.glyphMap;

// Header without logo: back arrow and optional title
export function Plain({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  return (
    <SafeAreaView style={ui.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={ui.content}
      >
        <View style={[ui.row, { minHeight: s(36), gap: s(12) }]}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Icon name="arrow-left" size={s(23)} color="#1F1F1F" />
          </Pressable>
          {title && (
            <Text style={[ui.title, { fontSize: s(16) }]}>{title}</Text>
          )}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export const Item = ({
  icon,
  title,
  sub,
  label,
  arrow = true,
  onPress,
}: {
  icon: IconName;
  title?: string;
  sub?: string;
  label?: string;
  arrow?: boolean;
  onPress?: () => void;
}) => (
  <Pressable
    style={[ui.card, ui.row, { minHeight: s(58), marginTop: s(9) }]}
    onPress={onPress}
  >
    <Icon name={icon} size={s(28)} color="#1F1F1F" style={ui.lead} />
    <View style={{ flex: 1 }}>
      {label && <Text style={ui.small}>{label}</Text>}
      <Text style={ui.title}>{title ?? "--"}</Text>
      {sub && <Text style={ui.small}>{sub}</Text>}
    </View>
    {arrow && <Icon name="chevron-right" size={s(20)} color="#1F1F1F" />}
  </Pressable>
);

export const Avatar = () => (
  <View
    style={{
      alignSelf: "center",
      marginTop: s(8),
      marginBottom: s(8),
      width: s(94),
      height: s(94),
      borderRadius: s(47),
      backgroundColor: "#E8E2D2",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Icon name="account" size={s(60)} color="#777" />
    <View
      style={[
        ui.badge,
        { position: "absolute", right: 0, bottom: 0, marginRight: 0 },
      ]}
    >
      <Icon name="pencil-outline" size={s(16)} color="#FFF" />
    </View>
  </View>
);

export default Plain;
