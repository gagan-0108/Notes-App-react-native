import { StyleSheet, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { AppTheme } from "../constants/colors";

type SearchFieldProps = {
  query: string;
  onQueryChange: (text: string) => void;
  palette: AppTheme;
};

const fieldStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 14,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Poppins_400Regular",
    paddingVertical: 12,
  },
});

function SearchField({ query, onQueryChange, palette }: SearchFieldProps) {
  return (
    <View
      style={[
        fieldStyles.container,
        {
          backgroundColor: palette.inputBg,
          borderColor: palette.inputBorder,
        },
      ]}
    >
      <Ionicons name="search-outline" size={18} color={palette.muted} />
      <TextInput
        style={[fieldStyles.input, { color: palette.body }]}
        value={query}
        onChangeText={onQueryChange}
        placeholder="Search notes…"
        placeholderTextColor={palette.placeholder}
      />
    </View>
  );
}

export default SearchField;
