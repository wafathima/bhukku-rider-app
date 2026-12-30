import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ComponentRef, useEffect, useRef, useState } from "react";
import {
  Alert,
  Dimensions,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Figma frame is 390 wide. Every number below is a Figma value.
const { width } = Dimensions.get("window");
const s = (n: number) => (Math.min(width, 430) / 390) * n;

export default function VerifyOtpScreen() {
  const router = useRouter();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = useState(24);

  // const inputRefs = useRef<Array<TextInput | null>>([]);
  const inputRefs = useRef<Array<ComponentRef<typeof TextInput> | null>>([]);

  // Countdown timer
  useEffect(() => {
    if (seconds === 0) return;

    const timer = setInterval(() => {
      setSeconds((previous) => Math.max(previous - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  // Handle OTP input
  const handleOtpChange = (value: string, index: number) => {
    const digit = value.replace(/[^0-9]/g, "").slice(-1);

    const updatedOtp = [...otp];
    updatedOtp[index] = digit;
    setOtp(updatedOtp);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Resend OTP
  const handleResend = () => {
    if (seconds > 0) return;

    setOtp(["", "", "", "", "", ""]);
    setSeconds(24);
    inputRefs.current[0]?.focus();
  };

  const handleVerify = () => {
    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      Alert.alert("Invalid OTP", "Please enter all 6 digits.");
      return;
    }

    router.replace("/registration-success");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        {/* Back button */}
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Feather name="arrow-left" size={s(22)} color="#29231F" />
        </Pressable>

        {/* Heading */}
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Verify your number</Text>

          <Text style={styles.description}>
            Enter the 6-digit code sent to{"\n"}
            +91 XXXXXXXXXX
          </Text>
        </View>

        {/* OTP inputs */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputRefs.current[index] = ref;
              }}
              style={[styles.otpInput, digit ? styles.filledInput : null]}
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
              onKeyPress={({ nativeEvent }) =>
                handleKeyPress(nativeEvent.key, index)
              }
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              textAlign="center"
              autoFocus={index === 0}
            />
          ))}
        </View>

        {/* Resend OTP */}
        <View style={styles.resendContainer}>
          <View style={styles.resendRow}>
            <Text style={styles.resendText}>Didn't receive the code? </Text>

            <Pressable onPress={handleResend} disabled={seconds > 0}>
              <Text style={styles.resendLink}>Resend code</Text>
            </Pressable>
          </View>

          <Text style={styles.timerText}>
            Resend in 00:{String(seconds).padStart(2, "0")}
          </Text>
        </View>

        {/* Verify button */}
        <Pressable style={styles.verifyButton} onPress={handleVerify}>
          <Text style={styles.verifyButtonText}>Verify</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8EA",
  },

  container: {
    flex: 1,
    paddingHorizontal: s(14),
  },

  backButton: {
    width: s(32),
    height: s(30),
    justifyContent: "center",
    marginLeft: s(4),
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

  description: {
    marginTop: s(13),
    fontSize: s(13),
    lineHeight: s(20),
    color: "#292929",
    textAlign: "center",
  },

  otpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: s(14),
    marginTop: s(49),
  },

  otpInput: {
    width: s(44),
    height: s(44),
    borderWidth: 1,
    borderColor: "#EDEAD8",
    borderRadius: s(6),
    backgroundColor: "#FFFFFF",
    fontSize: s(20),
    fontWeight: "600",
    color: "#512B27",
    padding: 0,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  filledInput: {
    borderColor: "#FFD16A",
  },

  resendContainer: {
    alignItems: "center",
    marginTop: s(49),
  },

  resendRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  resendText: {
    fontSize: s(12),
    lineHeight: s(18),
    color: "#858585",
  },

  resendLink: {
    fontSize: s(12),
    lineHeight: s(18),
    fontWeight: "500",
    color: "#F2C45E",
  },

  timerText: {
    marginTop: s(5),
    fontSize: s(12),
    lineHeight: s(18),
    color: "#858585",
  },

  verifyButton: {
    height: s(44),
    marginTop: s(49),
    backgroundColor: "#FFD16A",
    borderRadius: s(9),
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  verifyButtonText: {
    fontSize: s(14),
    fontWeight: "700",
    color: "#29231F",
  },
});
