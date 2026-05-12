import { Pressable, StyleSheet, Text, View } from "react-native";
import type { AppTheme } from "../constants/colors";

type NoteCardProps = {
  noteTitle: string;
  notePreview: string;
  createdAt: string;
  palette: AppTheme;
  onCardPress: () => void;
};

const baseCardStyle = StyleSheet.create({
  wrapper: {
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    elevation: 4,
  },
});

const cardTextStyles = StyleSheet.create({
  heading: {
    fontSize: 17,
    fontWeight: "700",
    fontFamily: "Poppins_700Bold",
    marginBottom: 6,
  },
  preview: {
    fontSize: 14,
    fontFamily: "Poppins_400Regular",
    lineHeight: 21,
    marginBottom: 10,
  },
  timestamp: {
    fontSize: 11,
    fontFamily: "Poppins_400Regular",
    textAlign: "right",
  },
});

function NoteCard({
  noteTitle,
  notePreview,
  createdAt,
  palette,
  onCardPress,
}: NoteCardProps) {
  const themedCard = StyleSheet.compose(baseCardStyle.wrapper, {
    backgroundColor: palette.surface,
    borderColor: palette.surfaceBorder,
  });

  return (
    <Pressable
      onPress={onCardPress}
      android_ripple={{ color: palette.surfaceBorder }}
      style={({ pressed }) => [
        themedCard,
        pressed && { opacity: 0.85 },
      ]}
    >
      <Text
        numberOfLines={1}
        style={[
          cardTextStyles.heading,
          {
            color: palette.heading,
            textShadowColor: palette.textShadow,
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 3,
          },
        ]}
      >
        {noteTitle}
      </Text>

      <Text
        numberOfLines={2}
        style={[cardTextStyles.preview, { color: palette.body }]}
      >
        {notePreview}
      </Text>

      <View
        style={{
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: palette.surfaceBorder,
          paddingTop: 8,
        }}
      >
        <Text style={[cardTextStyles.timestamp, { color: palette.muted }]}>
          {createdAt}
        </Text>
      </View>
    </Pressable>
  );
}

export default NoteCard;
