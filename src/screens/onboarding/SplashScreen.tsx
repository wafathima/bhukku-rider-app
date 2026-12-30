import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import {
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Figma frame is 390 wide. Every number below is a Figma value.
const { width } = Dimensions.get("window");
const s = (n: number) => (Math.min(width, 430) / 390) * n;

const DOODLES = [
  { name: "pizza", x: 44, y: 138, size: 40, rotate: "-15deg" },
  { name: "hamburger", x: 344, y: 138, size: 44, rotate: "8deg" },
  { name: "chef-hat", x: 25, y: 296, size: 36, rotate: "-10deg" },
  { name: "french-fries", x: 352, y: 299, size: 38, rotate: "12deg" },
  { name: "cup-outline", x: 25, y: 390, size: 36, rotate: "-8deg" },
  { name: "room-service-outline", x: 358, y: 380, size: 38, rotate: "10deg" },
] as const;

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/discover");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      {/* Doodles */}
      {DOODLES.map((d) => (
        <MaterialCommunityIcons
          key={d.name}
          name={d.name}
          size={s(d.size)}
          color="#FFD16A"
          style={{
            position: "absolute",
            left: s(d.x - d.size / 2),
            top: s(d.y - d.size / 2),
            opacity: 0.85,
            transform: [{ rotate: d.rotate }],
          }}
        />
      ))}

      {/* Bottom decorations */}
      <View style={styles.bottomLeftDecoration} />
      <View style={styles.bottomRightDecoration} />

      <SafeAreaView style={styles.safeArea}>
        {/* Logo */}
        <Image
          source={require("../../../assets/images/bhukku-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Tagline */}
        <Text style={styles.tagline}>
          Your Favourite Food{"\n"}
          Delivered to Your Door
        </Text>

        {/* Delivery bag */}
        <Image
          source={require("../../../assets/images/delivery-bag.png")}
          style={styles.bag}
          resizeMode="contain"
        />

        {/* Bottom text */}
        <Text style={styles.bottomText}>
          Good Food <Text style={styles.dot}>●</Text> Happy Mood
        </Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FAF8EA",
    overflow: "hidden",
  },

  safeArea: {
    flex: 1,
    alignItems: "center",
  },

  logo: {
    width: s(262),
    height: s(134),
    marginTop: s(108),
  },

  tagline: {
    marginTop: s(35),
    color: "#4B261D",
    fontSize: s(15),
    lineHeight: s(22),
    fontWeight: "600",
    textAlign: "center",
  },

  bag: {
    width: s(267),
    height: s(186),
    marginTop: s(55),
  },

  bottomText: {
    marginTop: s(72),
    color: "#4B261D",
    fontSize: s(12),
    lineHeight: s(18),
    fontWeight: "500",
  },

  dot: {
    color: "#FFD16A",
    fontSize: s(7),
  },

  bottomLeftDecoration: {
    position: "absolute",
    left: -s(41),
    bottom: -s(21),
    width: s(142),
    height: s(142),
    borderRadius: s(71),
    backgroundColor: "#FFD16A",
  },

  bottomRightDecoration: {
    position: "absolute",
    left: s(294),
    bottom: -s(44),
    width: s(122),
    height: s(122),
    borderRadius: s(61),
    backgroundColor: "#FFD16A",
  },
});
