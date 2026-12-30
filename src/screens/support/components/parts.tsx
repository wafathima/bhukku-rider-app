import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ReactNode } from "react";
import {
    ImageBackground,
    Pressable,
    ScrollView,
    StatusBar,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { s, ui } from "../../home/components/ui";

export type IconName = keyof typeof Icon.glyphMap;

export function Page({
  title,
  heading,
  text,
  children,
}: {
  title: string;
  heading: string;
  text?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  return (
    <SafeAreaView style={ui.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={ui.content}
      >
        <View style={[ui.row, { minHeight: s(40), gap: s(14) }]}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Icon name="arrow-left" size={s(23)} color="#1F1F1F" />
          </Pressable>
          <Text style={[ui.title, { fontSize: s(17) }]}>{title}</Text>
        </View>
        <ImageBackground
          source={require("../../../../assets/images/support-agent.webp")}
          resizeMode="cover"
          style={{
            height: s(130),
            justifyContent: "center",
            borderRadius: s(12),
            overflow: "hidden",
            backgroundColor: "#FFEFC4",
            marginVertical: s(8),
          }}
        >
          <View style={{ width: "56%", paddingLeft: s(16), gap: s(6) }}>
            <Text style={[ui.title, { fontSize: s(15) }]}>{heading}</Text>
            {text && <Text style={ui.small}>{text}</Text>}
          </View>
        </ImageBackground>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export const Row = ({
  title,
  sub,
  icon,
  arrow = "chevron-right",
  onPress,
}: {
  title: string;
  sub?: string;
  icon?: IconName;
  arrow?: IconName;
  onPress: () => void;
}) => (
  <Pressable style={[ui.card, ui.row, { marginTop: s(10) }]} onPress={onPress}>
    {icon && <Icon name={icon} size={s(28)} color="#1F1F1F" style={ui.lead} />}
    <View style={{ flex: 1, gap: s(2) }}>
      <Text style={[ui.title, { fontSize: s(sub ? 13 : 12) }]}>{title}</Text>
      {sub && <Text style={ui.small}>{sub}</Text>}
    </View>
    <Icon name={arrow} size={s(20)} color="#1F1F1F" />
  </Pressable>
);

export default Page;
