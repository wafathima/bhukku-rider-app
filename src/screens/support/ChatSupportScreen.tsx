import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Alert,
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
import { s } from "../home/components/ui";

export default function ChatSupportScreen() {
  const router = useRouter();

  const handleSend = () => {
    Alert.alert(
      "Chat unavailable",
      "Chat messaging will be connected when the backend is available.",
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Icon name="arrow-left" size={s(23)} color="#1F1F1F" />
          </Pressable>

          <Text style={styles.headerTitle}>Chat with Support</Text>

          <View style={{ width: s(23) }} />
        </View>

        {/* Chat Content */}
        <ScrollView
          style={styles.chatArea}
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Support Header Card */}
          <View style={styles.supportCard}>
            <Icon name="message-text-outline" size={s(25)} color="#292929" />

            <View style={styles.supportDetails}>
              <Text style={styles.supportName}>Bhukku Support</Text>

              <View style={styles.onlineRow}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>We're online</Text>
              </View>
            </View>
          </View>

          {/* Today */}
          <View style={styles.todayContainer}>
            <Text style={styles.todayText}>Today</Text>
          </View>

          {/* Welcome Message */}
          <View style={styles.messageContainer}>
            <View style={styles.messageBubble}>
              <Text style={styles.messageText}>
                Hi! 👋{"\n"}How can we help today?
              </Text>

              <Text style={styles.messageTime}>9:41 AM</Text>
            </View>
          </View>
        </ScrollView>

        {/* Message Input */}
        <View style={styles.inputContainer}>
          <Pressable
            onPress={() =>
              Alert.alert(
                "Attachments",
                "Chat attachments will be available after integration.",
              )
            }
            hitSlop={8}
          >
            <Icon name="paperclip" size={s(23)} color="#292929" />
          </Pressable>

          <TextInput
            style={styles.input}
            placeholder="Type your message..."
            placeholderTextColor="#8B8B8B"
            editable
            multiline
          />

          <Pressable
            style={styles.sendButton}
            onPress={handleSend}
            accessibilityRole="button"
            accessibilityLabel="Send message"
          >
            <Icon name="send" size={s(20)} color="#292929" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8EB",
  },
  container: {
    flex: 1,
    backgroundColor: "#FAF8EB",
  },
  header: {
    minHeight: s(48),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: s(17),
    gap: s(14),
  },
  headerTitle: {
    flex: 1,
    fontSize: s(16),
    fontWeight: "600",
    color: "#1F1F1F",
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    paddingHorizontal: s(15),
    paddingTop: s(8),
    paddingBottom: s(20),
  },
  supportCard: {
    minHeight: s(65),
    backgroundColor: "#FFF0CE",
    borderRadius: s(10),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: s(15),
    gap: s(13),
  },
  supportDetails: {
    gap: s(3),
  },
  supportName: {
    fontSize: s(13),
    fontWeight: "700",
    color: "#292929",
  },
  onlineRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(5),
  },
  onlineDot: {
    width: s(6),
    height: s(6),
    borderRadius: s(3),
    backgroundColor: "#36A852",
  },
  onlineText: {
    fontSize: s(10),
    color: "#777777",
  },
  todayContainer: {
    alignItems: "center",
    marginVertical: s(15),
  },
  todayText: {
    backgroundColor: "#E9EDF5",
    color: "#777777",
    fontSize: s(10),
    paddingHorizontal: s(12),
    paddingVertical: s(5),
    borderRadius: s(12),
  },
  messageContainer: {
    alignItems: "flex-start",
  },
  messageBubble: {
    backgroundColor: "#E5EAF4",
    borderRadius: s(12),
    borderTopLeftRadius: s(4),
    paddingHorizontal: s(13),
    paddingVertical: s(10),
    maxWidth: "85%",
  },
  messageText: {
    fontSize: s(12),
    color: "#292929",
    lineHeight: s(19),
  },
  messageTime: {
    fontSize: s(8),
    color: "#777777",
    textAlign: "right",
    marginTop: s(5),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: s(13),
    paddingVertical: s(9),
    gap: s(9),
    backgroundColor: "#FAF8EB",
  },
  input: {
    flex: 1,
    minHeight: s(39),
    maxHeight: s(90),
    backgroundColor: "#E5EAF4",
    borderRadius: s(7),
    paddingHorizontal: s(11),
    paddingVertical: s(8),
    fontSize: s(11),
    color: "#292929",
  },
  sendButton: {
    width: s(38),
    height: s(38),
    borderRadius: s(6),
    backgroundColor: "#FFD16A",
    alignItems: "center",
    justifyContent: "center",
  },
});
