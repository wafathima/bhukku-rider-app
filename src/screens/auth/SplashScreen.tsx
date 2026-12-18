// import { useRouter } from "expo-router";
// import { useEffect } from "react";
// import {
//     Image,
//     StyleSheet,
//     Text,
//     View,
//     useWindowDimensions,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// export default function SplashScreen() {
//   const router = useRouter();
//   const { width, height } = useWindowDimensions();

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       router.replace("/login");
//     }, 2500);

//     return () => clearTimeout(timer);
//   }, [router]);

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={[styles.container, { minHeight: height }]}>
//         {/* Top decorative shape */}
//         <View style={styles.topDecoration} />

//         {/* Bottom decorative shape */}
//         <View style={styles.bottomDecoration} />

//         {/* Logo and Admin label */}
//         <View style={styles.brandContainer}>
//           <Image
//             source={require("../../../assets/images/bhukku-logo.webp")}
//             style={[styles.logo, { width: width * 0.7 }]}
//             resizeMode="contain"
//           />

//           <View style={styles.adminBadge}>
//             <Text style={styles.adminText}>A D M I N</Text>
//           </View>
//         </View>

//         {/* Dashboard illustration */}
//         <View style={styles.illustrationContainer}>
//           <Image
//             source={require("../../../assets/images/splash-board.png")}
//             style={[
//               styles.illustration,
//               { width: width * 0.78, height: height * 0.28 },
//             ]}
//             resizeMode="contain"
//           />
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#FFFDF2",
//   },
//   container: {
//     flex: 1,
//     backgroundColor: "#FFFDF2",
//     alignItems: "center",
//     justifyContent: "center",
//     overflow: "hidden",
//   },
//   topDecoration: {
//     position: "absolute",
//     top: -65,
//     left: -65,
//     width: 250,
//     height: 160,
//     backgroundColor: "#FFD16A",
//     borderRadius: 100,
//     transform: [{ rotate: "-15deg" }],
//   },
//   bottomDecoration: {
//     position: "absolute",
//     bottom: -65,
//     right: -70,
//     width: 320,
//     height: 150,
//     backgroundColor: "#FFD16A",
//     borderRadius: 150,
//     transform: [{ rotate: "-10deg" }],
//   },
//   brandContainer: {
//     alignItems: "center",
//     marginTop: -30,
//   },
//   logo: {
//     height: 145,
//   },
//   adminBadge: {
//     backgroundColor: "#FFF0D0",
//     paddingHorizontal: 23,
//     paddingVertical: 9,
//     borderRadius: 25,
//     elevation: 2,
//     marginTop: -2,
//   },
//   adminText: {
//     color: "#4B261D",
//     fontSize: 11,
//     fontWeight: "800",
//     letterSpacing: 2,
//   },
//   illustrationContainer: {
//     alignItems: "center",
//     marginTop: 28,
//   },
//   illustration: {
//     maxWidth: 380,
//   },
// });

import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/login");
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top decorative shape */}
        <View style={styles.topDecoration} />

        {/* Bottom decorative shape */}
        <View style={styles.bottomDecoration} />

        {/* Logo and Admin label */}
        <View style={styles.brandContainer}>
          <Image
            source={require("../../../assets/images/bhukku-logo.webp")}
            style={styles.logo}
            resizeMode="contain"
          />

          <View style={styles.adminBadge}>
            <Text style={styles.adminText}>A D M I N</Text>
          </View>
        </View>

        {/* Dashboard illustration */}
        <View style={styles.illustrationContainer}>
          <Image
            source={require("../../../assets/images/splash-board.png")}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFDF2",
  },

  container: {
    flex: 1,
    backgroundColor: "#FFFDF2",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  topDecoration: {
    position: "absolute",
    top: -65,
    left: -65,
    width: 250,
    height: 160,
    backgroundColor: "#FFD16A",
    borderRadius: 100,
    transform: [{ rotate: "-15deg" }],
  },

  bottomDecoration: {
    position: "absolute",
    bottom: -65,
    right: -70,
    width: 320,
    height: 150,
    backgroundColor: "#FFD16A",
    borderRadius: 150,
    transform: [{ rotate: "-10deg" }],
  },

  brandContainer: {
    alignItems: "center",
    marginTop: -30,
  },

  logo: {
    width: 270,
    height: 145,
  },

  adminBadge: {
    backgroundColor: "#FFF0D0",
    paddingHorizontal: 23,
    paddingVertical: 9,
    borderRadius: 25,
    elevation: 2,
    marginTop: -2,
  },

  adminText: {
    color: "#4B261D",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
  },

  illustrationContainer: {
    alignItems: "center",
    marginTop: 28,
  },

  illustration: {
    width: "78%",
    height: 220,
    maxWidth: 380,
  },
});
