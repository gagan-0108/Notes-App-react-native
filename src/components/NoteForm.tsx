import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import type { AppTheme } from "../constants/colors";

type NoteFormProps = {
  titleValue: string;
  bodyValue: string;
  onTitleChange: (val: string) => void;
  onBodyChange: (val: string) => void;
  onSavePress: () => void;
  onBackPress: () => void;
  palette: AppTheme;
  isEditing: boolean;
};

const formLayout = StyleSheet.create({
  keyboardWrap: {
    flex: 1,
  },
  scrollArea: {
    flexGrow: 1,
    padding: 20,
    gap: 18,
  },
  actionRow: {
    flexDirection: "row",
    gap: 14,
    marginTop: 8,
  },
});

const inputBase = StyleSheet.create({
  field: {
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 10,
    borderWidth: 1,
  },
});

const btnStyles = StyleSheet.create({
  base: {
    flex: 1,
    height: 52,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    fontFamily: "Poppins_700Bold",
  },
});

function NoteForm({
  titleValue,
  bodyValue,
  onTitleChange,
  onBodyChange,
  onSavePress,
  onBackPress,
  palette,
  isEditing,
}: NoteFormProps) {
  const mergedTitleInput = StyleSheet.flatten([
    inputBase.field,
    {
      fontWeight: "700" as const,
      fontFamily: "Poppins_700Bold",
      fontSize: 18,
      color: palette.heading,
      backgroundColor: palette.inputBg,
      borderColor: palette.inputBorder,
    },
  ]);

  const mergedBodyInput = StyleSheet.flatten([
    inputBase.field,
    {
      minHeight: 180,
      color: palette.body,
      backgroundColor: palette.inputBg,
      borderColor: palette.inputBorder,
    },
  ]);

  return (
    <KeyboardAvoidingView
      style={formLayout.keyboardWrap}
      behavior={Platform.OS === "android" ? "height" : "padding"}
      keyboardVerticalOffset={Platform.OS === "android" ? 0 : 80}
    >
      <ScrollView
        contentContainerStyle={formLayout.scrollArea}
        keyboardShouldPersistTaps="handled"
      >
        <TextInput
          style={mergedTitleInput}
          value={titleValue}
          onChangeText={onTitleChange}
          placeholder="Note title"
          placeholderTextColor={palette.placeholder}
          maxLength={100}
        />

        <TextInput
          style={mergedBodyInput}
          value={bodyValue}
          onChangeText={onBodyChange}
          placeholder="Start writing your note…"
          placeholderTextColor={palette.placeholder}
          multiline
          textAlignVertical="top"
        />

        <View style={formLayout.actionRow}>
          <Pressable
            onPress={onBackPress}
            android_ripple={{ color: palette.surfaceBorder }}
            style={({ pressed }) => [
              btnStyles.base,
              {
                borderWidth: 1,
                borderColor: palette.surfaceBorder,
                backgroundColor: "transparent",
              },
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text style={[btnStyles.label, { color: palette.muted }]}>
              Back
            </Text>
          </Pressable>

          <Pressable
            onPress={onSavePress}
            android_ripple={{ color: "rgba(255,255,255,0.2)" }}
            style={({ pressed }) => [
              btnStyles.base,
              {
                backgroundColor: palette.accent,
                elevation: 3,
              },
              pressed && { opacity: 0.8 },
            ]}
          >
            <Text style={[btnStyles.label, { color: palette.accentText }]}>
              {isEditing ? "Update" : "Save"}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default NoteForm;
