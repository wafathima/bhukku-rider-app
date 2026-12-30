import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Dimensions,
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
import Svg, { Path } from "react-native-svg";

// Figma frame is 390 wide. Every number below is a Figma value.
const { width } = Dimensions.get("window");
const s = (n: number) => (Math.min(width, 430) / 390) * n;

type AuthScreenProps = {
  mode: "login" | "register";
};

function GoogleIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Path
        fill="#FFC107"
        d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
      />
      <Path
        fill="#FF3D00"
        d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
      />
      <Path
        fill="#4CAF50"
        d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
      />
      <Path
        fill="#1976D2"
        d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
      />
    </Svg>
  );
}

export default function AuthScreen({ mode }: AuthScreenProps) {
  const router = useRouter();
  const isLogin = mode === "login";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const iconSize = s(18);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Back button */}
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Feather name="chevron-left" size={s(24)} color="#29231F" />
          </Pressable>

          {/* Heading */}
          <View style={styles.headingContainer}>
            <Text style={styles.heading}>
              {isLogin ? "Welcome Back" : "Create account"}
            </Text>
            <Text style={styles.subtitle}>
              {isLogin
                ? "Login to your account to continue"
                : "Join us for a better food experience"}
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {!isLogin && (
              <View style={styles.inputContainer}>
                <Feather name="user" size={iconSize} color="#555555" />
                <TextInput
                  style={styles.input}
                  placeholder="Full name"
                  placeholderTextColor="#6B6B6B"
                  value={fullName}
                  onChangeText={setFullName}
                  autoCapitalize="words"
                />
              </View>
            )}

            <View style={styles.inputContainer}>
              <Feather name="mail" size={iconSize} color="#555555" />
              <TextInput
                style={styles.input}
                placeholder="Email or phone number"
                placeholderTextColor="#6B6B6B"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Feather name="lock" size={iconSize} color="#555555" />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#6B6B6B"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <Pressable
                hitSlop={10}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Feather
                  name={showPassword ? "eye-off" : "eye"}
                  size={iconSize}
                  color="#555555"
                />
              </Pressable>
            </View>

            {/* Main button */}
            <Pressable
              style={styles.mainButton}
              onPress={() => {
                if (isLogin) {
                  router.push("/no-outlet");
                } else {
                  router.push("/verify-otp");
                }
              }}
            >
              <Text style={styles.mainButtonText}>
                {isLogin ? "Login" : "Register"}
              </Text>
            </Pressable>
          </View>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.orText}>or</Text>
            <View style={styles.divider} />
          </View>

          {/* Social buttons */}
          <View style={styles.socialContainer}>
            <Pressable style={styles.socialButton}>
              <GoogleIcon size={s(18)} />
              <Text style={styles.socialText}>Continue with Google</Text>
            </Pressable>

            <Pressable style={styles.socialButton}>
              <Ionicons name="logo-apple" size={s(20)} color="#000000" />
              <Text style={styles.socialText}>Continue with Apple</Text>
            </Pressable>
          </View>

          <View style={styles.spacer} />

          {/* Switch login/register */}
          <View style={styles.bottomContainer}>
            <Text style={styles.bottomText}>
              {isLogin
                ? "Don't have an account? "
                : "Already have an account? "}
            </Text>
            <Pressable
              onPress={() => router.replace(isLogin ? "/register" : "/login")}
            >
              <Text style={styles.linkText}>
                {isLogin ? "Register" : "Login"}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const cardShadow = {
  shadowColor: "#000",
  shadowOpacity: 0.07,
  shadowRadius: 4,
  shadowOffset: { width: 0, height: 2 },
  elevation: 2,
} as const;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8EA",
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: s(14),
    paddingBottom: s(59),
  },
  backButton: {
    width: s(32),
    height: s(30),
    justifyContent: "center",
    marginLeft: s(2),
  },
  headingContainer: {
    alignItems: "center",
    marginTop: s(45),
  },
  heading: {
    fontSize: s(24),
    lineHeight: s(32),
    fontWeight: "700",
    color: "#512B27",
  },
  subtitle: {
    fontSize: s(13),
    lineHeight: s(20),
    color: "#292929",
    marginTop: s(12),
    textAlign: "center",
  },
  form: {
    marginTop: s(36),
    gap: s(26),
  },
  inputContainer: {
    height: s(50),
    borderWidth: 1,
    borderColor: "#E9E6D9",
    borderRadius: s(10),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: s(14),
    backgroundColor: "#FAF8EA",
    ...cardShadow,
  },
  input: {
    flex: 1,
    marginLeft: s(10),
    fontSize: s(13),
    color: "#292929",
    paddingVertical: 0,
  },
  mainButton: {
    height: s(44),
    backgroundColor: "#FFD16A",
    borderRadius: s(9),
    alignItems: "center",
    justifyContent: "center",
    ...cardShadow,
  },
  mainButtonText: {
    color: "#29231F",
    fontSize: s(14),
    fontWeight: "700",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: s(28),
    marginBottom: s(31),
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#AAA79B",
  },
  orText: {
    fontSize: s(12),
    lineHeight: s(16),
    color: "#555555",
    marginHorizontal: s(20),
  },
  socialContainer: {
    gap: s(29),
  },
  socialButton: {
    height: s(50),
    borderWidth: 1,
    borderColor: "#E9E6D9",
    borderRadius: s(10),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(10),
    backgroundColor: "#FAF8EA",
    ...cardShadow,
  },
  socialText: {
    fontSize: s(13),
    color: "#292929",
  },
  spacer: {
    flex: 1,
    minHeight: s(24),
  },
  bottomContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomText: {
    fontSize: s(13),
    lineHeight: s(18),
    color: "#858585",
  },
  linkText: {
    fontSize: s(13),
    lineHeight: s(18),
    fontWeight: "500",
    color: "#F2C45E",
  },
});
