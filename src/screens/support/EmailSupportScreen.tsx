import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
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

export default function EmailSupportScreen() {
  const router = useRouter();

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState<{
    name: string;
    uri: string;
    size: number;
  } | null>(null);

  const handleAttachment = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["image/png", "image/jpeg", "application/pdf"],
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled) return;

      const file = result.assets[0];

      if (file.size && file.size > 5 * 1024 * 1024) {
        Alert.alert("File too large", "Please select a file up to 5 MB.");
        return;
      }

      setAttachment({
        name: file.name,
        uri: file.uri,
        size: file.size ?? 0,
      });
    } catch {
      Alert.alert("Error", "Unable to select the attachment.");
    }
  };

  const handleSubmit = () => {
    if (!subject.trim()) {
      Alert.alert("Required", "Please enter a subject.");
      return;
    }

    if (!message.trim()) {
      Alert.alert("Required", "Please enter your message.");
      return;
    }

    Alert.alert(
      "Form completed",
      "Email submission will be available when the support backend is integrated.",
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Icon name="arrow-left" size={s(23)} color="#1F1F1F" />
          </Pressable>

          <Text style={styles.headerTitle}>Email Support</Text>

          <View style={{ width: s(23) }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* Subject */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              Subject<Text style={styles.required}>*</Text>
            </Text>

            <TextInput
              style={styles.subjectInput}
              placeholder="Enter Your Subject"
              placeholderTextColor="#999999"
              value={subject}
              onChangeText={setSubject}
              maxLength={100}
            />
          </View>

          {/* Message */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              Your message<Text style={styles.required}>*</Text>
            </Text>

            <TextInput
              style={styles.messageInput}
              placeholder="Explain the issue or query..."
              placeholderTextColor="#999999"
              value={message}
              onChangeText={setMessage}
              multiline
              textAlignVertical="top"
              maxLength={500}
            />

            <Text style={styles.characterCount}>{message.length}/500</Text>
          </View>

          {/* Attachment */}
          <View style={styles.attachmentSection}>
            <Pressable
              style={styles.attachmentButton}
              onPress={handleAttachment}
            >
              <Icon name="paperclip" size={s(24)} color="#292929" />

              <View style={styles.attachmentTextContainer}>
                <Text style={styles.attachmentTitle}>
                  Attach File (Optional)
                </Text>

                <Text style={styles.attachmentSubtitle}>
                  PNG, JPG, PDF up to 5 MB
                </Text>
              </View>
            </Pressable>

            {attachment && (
              <View style={styles.selectedFile}>
                <Icon name="file-check-outline" size={s(19)} color="#388E3C" />

                <Text style={styles.fileName} numberOfLines={1}>
                  {attachment.name}
                </Text>

                <Pressable onPress={() => setAttachment(null)}>
                  <Icon name="close-circle" size={s(20)} color="#D9534F" />
                </Pressable>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Send Email */}
        <View style={styles.bottomContainer}>
          <Pressable style={styles.sendButton} onPress={handleSubmit}>
            <Icon name="send-outline" size={s(19)} color="#292929" />

            <Text style={styles.sendButtonText}>Send Email</Text>
          </Pressable>
        </View>
      </View>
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
    paddingHorizontal: s(16),
  },
  header: {
    minHeight: s(48),
    flexDirection: "row",
    alignItems: "center",
    gap: s(14),
  },
  headerTitle: {
    flex: 1,
    fontSize: s(16),
    fontWeight: "600",
    color: "#1F1F1F",
  },
  scrollContent: {
    paddingTop: s(15),
    paddingBottom: s(20),
  },
  fieldContainer: {
    marginBottom: s(18),
  },
  label: {
    fontSize: s(12),
    fontWeight: "600",
    color: "#292929",
    marginBottom: s(8),
  },
  required: {
    color: "#D9534F",
  },
  subjectInput: {
    height: s(43),
    borderWidth: 1,
    borderColor: "#F0ECD9",
    borderRadius: s(6),
    paddingHorizontal: s(11),
    fontSize: s(11),
    color: "#292929",
  },
  messageInput: {
    minHeight: s(145),
    borderWidth: 1,
    borderColor: "#F0ECD9",
    borderRadius: s(6),
    paddingHorizontal: s(11),
    paddingTop: s(12),
    fontSize: s(11),
    color: "#292929",
  },
  characterCount: {
    textAlign: "right",
    fontSize: s(9),
    color: "#888888",
    marginTop: s(4),
  },
  attachmentSection: {
    marginTop: s(15),
    alignItems: "center",
  },
  attachmentButton: {
    minHeight: s(65),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(10),
  },
  attachmentTextContainer: {
    gap: s(4),
  },
  attachmentTitle: {
    fontSize: s(11),
    fontWeight: "600",
    color: "#292929",
  },
  attachmentSubtitle: {
    fontSize: s(9),
    color: "#888888",
  },
  selectedFile: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(8),
    backgroundColor: "#FFF0CE",
    padding: s(10),
    borderRadius: s(7),
    width: "100%",
    marginTop: s(10),
  },
  fileName: {
    flex: 1,
    fontSize: s(10),
    color: "#292929",
  },
  bottomContainer: {
    paddingTop: s(10),
    paddingBottom: s(16),
  },
  sendButton: {
    height: s(46),
    backgroundColor: "#FFD16A",
    borderRadius: s(8),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(9),
  },
  sendButtonText: {
    fontSize: s(12),
    fontWeight: "700",
    color: "#292929",
  },
});
