import { StyleSheet, Switch, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { AppTheme } from "../constants/colors";

type ThemeToggleProps = {
  isDark: boolean;
  onToggle: (val: boolean) => void;
  palette: AppTheme;
};

const toggleStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  label: {
    fontSize: 12,
    fontFamily: "Poppins_500Medium",
  },
});

function ThemeToggle({ isDark, onToggle, palette }: ThemeToggleProps) {
  return (
    <View style={toggleStyles.row}>
      <Ionicons
        name={isDark ? "moon" : "sunny"}
        size={18}
        color={palette.muted}
      />
      <Switch
        value={isDark}
        onValueChange={onToggle}
        trackColor={{ false: "#D4D4D4", true: "#333333" }}
        thumbColor={isDark ? "#FFFFFF" : "#111111"}
      />
      <Text style={[toggleStyles.label, { color: palette.muted }]}>
        {isDark ? "Dark" : "Light"}
      </Text>
    </View>
  );
}

export default ThemeToggle;
