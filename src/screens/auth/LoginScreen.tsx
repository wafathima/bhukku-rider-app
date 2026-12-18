import { useState } from "react";
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFDF8" />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.topDecoration} />

          {/* Bhukku Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={require("../../../assets/images/bhukku-logo.webp")}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.adminLabel}>A D M I N</Text>
          </View>

          {/* Login Heading */}
          <View style={styles.headingContainer}>
            <Text style={styles.heading}>Admin Login</Text>
            <Text style={styles.subtitle}>
              Login to your account to continue
            </Text>
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>✉</Text>
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor="#8A817B"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>♙</Text>
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#8A817B"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Text style={styles.eyeIcon}>{showPassword ? "◉" : "◎"}</Text>
            </Pressable>
          </View>

          {/* Forgot Password */}
          <Pressable style={styles.forgotContainer}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </Pressable>

          {/* Login Button */}
          <Pressable style={styles.loginButton}>
            <Text style={styles.loginButtonText}>Login</Text>
          </Pressable>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.orText}>or</Text>
            <View style={styles.divider} />
          </View>

          {/* Google Button */}
          <Pressable style={styles.socialButton}>
            <Text style={styles.googleIcon}>G</Text>
            <Text style={styles.socialText}>Continue with Google</Text>
          </Pressable>

          {/* Apple Button */}
          <Pressable style={styles.socialButton}>
            <Text style={styles.appleIcon}>●</Text>
            <Text style={styles.socialText}>Continue with Apple</Text>
          </Pressable>

          {/* Register */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Don't have an account? </Text>
            <Pressable>
              <Text style={styles.registerLink}>Register</Text>
            </Pressable>
          </View>

          <View style={styles.bottomDecoration} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFDF8",
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingBottom: 45,
  },
  topDecoration: {
    position: "absolute",
    top: -100,
    left: -70,
    width: 220,
    height: 190,
    backgroundColor: "#FFF0CD",
    borderRadius: 100,
  },
  logoContainer: {
    alignItems: "center",
    marginTop: 48,
  },
  logo: {
    width: 165,
    height: 115,
  },
  adminLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#3F241D",
    marginTop: -4,
  },
  headingContainer: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 26,
  },
  heading: {
    fontSize: 22,
    fontWeight: "800",
    color: "#4B261D",
  },
  subtitle: {
    fontSize: 12,
    color: "#655D58",
    marginTop: 7,
  },
  inputContainer: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7E1D9",
    borderRadius: 9,
    paddingHorizontal: 13,
    marginBottom: 13,
    elevation: 1,
  },
  inputIcon: {
    fontSize: 19,
    color: "#4B261D",
    marginRight: 11,
  },
  input: {
    flex: 1,
    height: "100%",
    fontSize: 12,
    color: "#4B261D",
  },
  eyeIcon: {
    fontSize: 18,
    color: "#776E68",
    paddingLeft: 8,
  },
  forgotContainer: {
    alignItems: "flex-end",
    marginBottom: 18,
  },
  forgotText: {
    color: "#E5A928",
    fontSize: 11,
    fontWeight: "600",
  },
  loginButton: {
    height: 46,
    borderRadius: 30,
    backgroundColor: "#FFD16A",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  loginButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4B261D",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#EEE9E1",
  },
  orText: {
    fontSize: 12,
    color: "#756D67",
    marginHorizontal: 14,
  },
  socialButton: {
    height: 48,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7E1D9",
    borderRadius: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
    elevation: 1,
  },
  googleIcon: {
    fontSize: 21,
    fontWeight: "900",
    color: "#4285F4",
    marginRight: 13,
  },
  appleIcon: {
    fontSize: 20,
    color: "#000000",
    marginRight: 13,
  },
  socialText: {
    fontSize: 12,
    color: "#24201D",
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 48,
  },
  registerText: {
    fontSize: 11,
    color: "#716963",
  },
  registerLink: {
    fontSize: 11,
    fontWeight: "700",
    color: "#E5A928",
  },
  bottomDecoration: {
    position: "absolute",
    bottom: -100,
    right: -80,
    width: 260,
    height: 150,
    backgroundColor: "#FFF0CD",
    borderRadius: 120,
    zIndex: -1,
  },
});
