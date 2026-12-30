import { Feather, MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ReactNode } from "react";
import {
    Dimensions,
    Image,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");
export const s = (n: number) => (Math.min(width, 430) / 390) * n;
type IconName = keyof typeof Icon.glyphMap;

export default function Screen({
  children,
  footer,
}: {
  children: ReactNode;
  footer?: ReactNode;
}) {
  const router = useRouter();
  return (
    <SafeAreaView style={ui.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={ui.content}
      >
        <View style={ui.row}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Feather name="arrow-left" size={s(21)} color="#1F1F1F" />
          </Pressable>
          <Image
            source={require("../../../../assets/images/bhukku-logo.png")}
            style={ui.logo}
            resizeMode="contain"
          />
          <View style={ui.menu}>
            <Feather name="menu" size={s(18)} color="#1F1F1F" />
          </View>
        </View>
        {children}
      </ScrollView>
      {footer}
    </SafeAreaView>
  );
}

export const Card = ({ children }: { children: ReactNode }) => (
  <View style={ui.card}>{children}</View>
);

export const Banner = ({
  text,
  icon,
  pale,
}: {
  text: string;
  icon: IconName;
  pale?: boolean;
}) => (
  <View
    style={[
      ui.card,
      ui.row,
      { backgroundColor: pale ? "#FBF7DC" : "#FFF0CC", borderWidth: 0 },
    ]}
  >
    <View style={ui.badge}>
      <Icon name={icon} size={s(18)} color="#FFF" />
    </View>
    <Text style={ui.bannerText}>{text}</Text>
  </View>
);

export const Place = ({ label }: { label: "Pick up" | "Customer" }) => (
  <View style={[ui.row, ui.gap]}>
    <Icon name="map-marker" size={s(16)} color="#1F1F1F" style={ui.lead} />
    <Text style={ui.text}>
      {label} location: --{"\n"}Address: --
    </Text>
  </View>
);

export const Person = ({ customer }: { customer?: boolean }) => (
  <View style={ui.row}>
    <View style={ui.avatar}>
      <Icon
        name={customer ? "account" : "storefront-outline"}
        size={s(customer ? 40 : 26)}
        color={customer ? "#000" : "#B58A00"}
      />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={ui.title}>
        {customer ? "Customer name: --" : "Restaurant name: --"}
      </Text>
      <Text style={ui.text}>{customer ? "Customer" : "Category: --"}</Text>
      <Text style={ui.text}>
        <Icon
          name={customer ? "phone-outline" : "star-outline"}
          size={s(13)}
          color={customer ? "#1F1F1F" : "#F2B51D"}
        />{" "}
        --
      </Text>
    </View>
  </View>
);

export const Stats = ({ items }: { items: [IconName, string][] }) => (
  <View style={[ui.row, ui.gap, { gap: s(8) }]}>
    {items.map(([icon, label]) => (
      <View key={label} style={ui.stat}>
        <Icon name={icon} size={s(20)} color="#1F1F1F" />
        <Text style={ui.title}>--</Text>
        <Text style={ui.small}>{label}</Text>
      </View>
    ))}
  </View>
);

export const Items = () => (
  <>
    {[0, 1].map((i) => (
      <View key={i} style={[ui.row, ui.gap]}>
        <View style={ui.thumb} />
        <Text style={[ui.text, { flex: 1 }]}>Item name: --</Text>
        <Text style={ui.text}>x --</Text>
        <Text style={[ui.text, { marginLeft: s(24) }]}>₹ --</Text>
      </View>
    ))}
  </>
);

export const Code = ({ title }: { title: string }) => (
  <View style={[ui.card, ui.row]}>
    <Icon name="qrcode" size={s(30)} color="#1F1F1F" style={ui.lead} />
    <View>
      <Text style={ui.title}>{title}</Text>
      <Text style={ui.code}>----</Text>
    </View>
  </View>
);

export const Map = () => (
  <Image
    source={require("../../../../assets/images/delivery-map.png")}
    style={ui.map}
    resizeMode="cover"
  />
);

export const Button = ({
  title,
  outline,
  onPress,
}: {
  title: string;
  outline?: boolean;
  onPress?: () => void;
}) => (
  <Pressable style={[ui.button, outline && ui.outline]} onPress={onPress}>
    <Text style={[ui.buttonText, outline && { color: "#F2C45E" }]}>
      {title}
    </Text>
  </Pressable>
);

export const ui = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FAF8EA" },
  content: { paddingHorizontal: s(14), paddingTop: s(8), paddingBottom: s(20) },
  row: { flexDirection: "row", alignItems: "center" },
  logo: {
    width: s(68),
    height: s(40),
    marginLeft: s(22),
    marginRight: "auto",
    transform: [{ scale: 1.8 }],
  },
  menu: {
    width: s(32),
    height: s(32),
    borderRadius: s(16),
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  card: {
    marginTop: s(12),
    padding: s(13),
    borderWidth: 1,
    borderColor: "#F0ECD9",
    borderRadius: s(9),
  },
  badge: {
    width: s(30),
    height: s(30),
    borderRadius: s(15),
    backgroundColor: "#FFD16A",
    alignItems: "center",
    justifyContent: "center",
    marginRight: s(10),
  },
  bannerText: { fontSize: s(13), fontWeight: "600", color: "#E5B53F" },
  gap: { marginTop: s(12) },
  lead: { marginRight: s(10) },
  avatar: {
    width: s(52),
    height: s(52),
    borderRadius: s(26),
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: s(12),
  },
  title: { fontSize: s(14), fontWeight: "700", color: "#1F1F1F" },
  text: { fontSize: s(12), lineHeight: s(18), color: "#444" },
  small: { fontSize: s(10), color: "#666" },
  stat: {
    flex: 1,
    alignItems: "center",
    gap: s(4),
    paddingVertical: s(10),
    borderWidth: 1,
    borderColor: "#F0ECD9",
    borderRadius: s(7),
  },
  thumb: {
    width: s(28),
    height: s(28),
    borderRadius: s(14),
    backgroundColor: "#EEE7D0",
    marginRight: s(10),
  },
  code: { fontSize: s(18), color: "#1F1F1F" },
  map: { width: "100%", height: s(150), borderRadius: s(9), marginTop: s(12) },
  button: {
    height: s(42),
    marginTop: s(10),
    borderRadius: s(7),
    backgroundColor: "#FFD16A",
    borderWidth: 1,
    borderColor: "#FFD16A",
    alignItems: "center",
    justifyContent: "center",
  },
  outline: { backgroundColor: "transparent" },
  buttonText: { fontSize: s(12), fontWeight: "700", color: "#4B261D" },
});
