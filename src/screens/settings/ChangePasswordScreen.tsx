import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { s } from "../home/components/ui";
import { Banner, Screen, ui } from "./components/settings";

function Field({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <View style={{ marginBottom: s(14) }}>
      <Text style={[ui.title, { marginBottom: s(7) }]}>{label}</Text>
      <View style={styles.input}>
        <Icon name="lock-outline" size={s(16)} color="#292929" />
        <TextInput
          style={styles.text}
          placeholder={placeholder}
          placeholderTextColor="#999999"
          value={value}
          onChangeText={onChange}
          secureTextEntry={!visible}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Pressable onPress={() => setVisible(!visible)} hitSlop={10}>
          <Icon
            name={visible ? "eye-outline" : "eye-off-outline"}
            size={s(16)}
            color="#888888"
          />
        </Pressable>
      </View>
    </View>
  );
}

function Hint({ ok, text }: { ok: boolean; text: string }) {
  const color = ok ? "#218A43" : "#B04438";
  return (
    <View style={styles.hint}>
      <Icon
        name={ok ? "check-circle" : "alert-circle-outline"}
        size={s(12)}
        color={color}
      />
      <Text style={[ui.subtitle, { flex: 1, color }]}>{text}</Text>
    </View>
  );
}

export default function ChangePasswordScreen() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const valid =
    next.length >= 8 &&
    [/[A-Z]/, /[a-z]/, /[0-9]/, /[^A-Za-z0-9]/].every((r) => r.test(next));
  const match = confirm.length > 0 && next === confirm;

  const update = () => {
    if (!current.trim())
      return Alert.alert("Required", "Please enter your current password.");
    if (!valid)
      return Alert.alert(
        "Invalid password",
        "Your new password must meet all the requirements.",
      );
    if (!match)
      return Alert.alert("Password mismatch", "Your passwords do not match.");
    Alert.alert(
      "Details are valid",
      "Password updating will work once the backend is connected.",
    );
  };

  return (
    <Screen title="Change Password">
      <Banner
        icon="lock-outline"
        text="Update your password to keep your account secure."
      />
      <Field
        label="Current Password"
        placeholder="Enter Current Password"
        value={current}
        onChange={setCurrent}
      />
      <Field
        label="New Password"
        placeholder="Enter New Password"
        value={next}
        onChange={setNext}
      />
      {!!next && (
        <Hint
          ok={valid}
          text={
            valid
              ? "Password meets all requirements."
              : "Use at least 8 characters with an uppercase letter, lowercase letter, number, and special character."
          }
        />
      )}
      <Field
        label="Confirm New Password"
        placeholder="Re-enter New Password"
        value={confirm}
        onChange={setConfirm}
      />
      {!!confirm && (
        <Hint
          ok={match}
          text={match ? "Passwords match." : "Passwords do not match."}
        />
      )}
      <Pressable style={styles.button} onPress={update}>
        <Text style={ui.title}>Update Password</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(9),
    paddingHorizontal: s(10),
    borderWidth: 1,
    borderColor: "#EFEBDB",
    borderRadius: s(6),
    backgroundColor: "#FBFAF1",
  },
  text: {
    flex: 1,
    height: s(40),
    fontSize: s(10),
    color: "#292929",
    paddingVertical: 0,
  },
  hint: {
    flexDirection: "row",
    gap: s(5),
    marginTop: -s(7),
    marginBottom: s(13),
  },
  button: {
    height: s(40),
    borderRadius: s(20),
    backgroundColor: "#FFD16A",
    alignItems: "center",
    justifyContent: "center",
    marginTop: s(30),
  },
});
