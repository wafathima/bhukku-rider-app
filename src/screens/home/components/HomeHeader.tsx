import { Feather } from "@expo/vector-icons";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";

const { width } = Dimensions.get("window");
const s = (n: number) => (Math.min(width, 430) / 390) * n;
// Export the photo from Figma, then use require("../../../../assets/images/rider-avatar.png")
const AVATAR = null;

export default function HomeHeader({ showBell = false }) {
  return (
    <View>
      <View style={[styles.row, { justifyContent: "space-between" }]}>
        <Image
          source={require("../../../../assets/images/bhukku-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.menu}>
          <Feather name="menu" size={s(18)} color="#1F1F1F" />
        </View>
      </View>
      <View style={[styles.row, { marginTop: s(14) }]}>
        {AVATAR ? (
          <Image source={AVATAR} style={styles.avatar} />
        ) : (
          <View style={styles.avatar}>
            <Feather name="user" size={s(24)} color="#777" />
          </View>
        )}
        <View style={{ flex: 1, marginLeft: s(12) }}>
          <Text style={styles.hello}>Good Morning</Text>
          <Text style={styles.name}>Rider</Text>
        </View>
        {showBell && <Feather name="bell" size={s(20)} color="#1F1F1F" />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  logo: { width: s(72), height: s(40), transform: [{ scale: 1.8 }] },
  menu: {
    width: s(34),
    height: s(34),
    borderRadius: s(17),
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  avatar: {
    width: s(48),
    height: s(48),
    borderRadius: s(24),
    backgroundColor: "#E8E2D2",
    alignItems: "center",
    justifyContent: "center",
  },
  hello: { fontSize: s(13), color: "#222" },
  name: { fontSize: s(16), fontWeight: "700", color: "#1F1F1F" },
});
