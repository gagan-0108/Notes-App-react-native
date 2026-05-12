import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FlatList,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { DARK_PALETTE, LIGHT_PALETTE } from "../constants/colors";
import type { AppTheme } from "../constants/colors";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";
import SearchField from "../components/SearchField";
import ThemeToggle from "../components/ThemeToggle";

/* ───────────────── types ───────────────── */

interface NoteItem {
  id: number;
  title: string;
  body: string;
  timestamp: string;
}

type ScreenName = "listing" | "editor";

/* ───────────────── helpers ───────────────── */

function formatTimestamp(): string {
  const now = new Date();
  const day = now.getDate().toString().padStart(2, "0");
  const month = (now.getMonth() + 1).toString().padStart(2, "0");
  const year = now.getFullYear();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  return `${day}/${month}/${year}  ${hours}:${minutes}`;
}

/* ───────────────── main component ───────────────── */

export default function HomeScreen() {
  const systemScheme = useColorScheme();
  const { width: screenWidth } = useWindowDimensions();

  const [darkModeOn, setDarkModeOn] = useState(systemScheme === "dark");
  const [allNotes, setAllNotes] = useState<NoteItem[]>([]);
  const [searchText, setSearchText] = useState("");
  const [activeScreen, setActiveScreen] = useState<ScreenName>("listing");
  const [editTarget, setEditTarget] = useState<NoteItem | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formBody, setFormBody] = useState("");

  const palette: AppTheme = darkModeOn ? DARK_PALETTE : LIGHT_PALETTE;

  /* sync with system theme on change */
  useEffect(() => {
    setDarkModeOn(systemScheme === "dark");
  }, [systemScheme]);

  /* responsive: 2 columns on wide screens (tablets) */
  const columnCount = screenWidth >= 600 ? 2 : 1;
  const horizontalPad = screenWidth >= 600 ? 28 : 18;

  /* filtered list */
  const visibleNotes = useMemo(
    () =>
      allNotes.filter((n) =>
        n.title.toLowerCase().includes(searchText.toLowerCase()),
      ),
    [allNotes, searchText],
  );

  /* ── note actions ── */

  const openNewNote = useCallback(() => {
    setEditTarget(null);
    setFormTitle("");
    setFormBody("");
    setActiveScreen("editor");
  }, []);

  const openEditNote = useCallback((note: NoteItem) => {
    setEditTarget(note);
    setFormTitle(note.title);
    setFormBody(note.body);
    setActiveScreen("editor");
  }, []);

  const handleSave = useCallback(() => {
    if (formTitle.trim().length === 0) return;

    if (editTarget !== null) {
      setAllNotes((prev) =>
        prev.map((n) =>
          n.id === editTarget.id
            ? { ...n, title: formTitle, body: formBody, timestamp: formatTimestamp() }
            : n,
        ),
      );
    } else {
      const fresh: NoteItem = {
        id: Date.now(),
        title: formTitle,
        body: formBody,
        timestamp: formatTimestamp(),
      };
      setAllNotes((prev) => [fresh, ...prev]);
    }

    setFormTitle("");
    setFormBody("");
    setEditTarget(null);
    setActiveScreen("listing");
  }, [formTitle, formBody, editTarget]);

  const handleBack = useCallback(() => {
    setFormTitle("");
    setFormBody("");
    setEditTarget(null);
    setActiveScreen("listing");
  }, []);

  const handleDelete = useCallback(
    (noteId: number) => {
      setAllNotes((prev) => prev.filter((n) => n.id !== noteId));
    },
    [],
  );

  /* ───────────────── EDITOR SCREEN ───────────────── */

  if (activeScreen === "editor") {
    return (
      <SafeAreaView style={[screenStyles.root, { backgroundColor: palette.bg }]}>
        {/* header with ImageBackground */}
        <ImageBackground
          source={require("@/assets/images/logo-glow.png")}
          resizeMode="cover"
          style={editorStyles.headerImage}
          imageStyle={{ opacity: 0.15 }}
        >
          <View style={editorStyles.headerOverlay}>
            <Pressable
              onPress={handleBack}
              android_ripple={{ color: palette.surfaceBorder }}
              style={editorStyles.headerBackBtn}
            >
              <Ionicons name="arrow-back" size={22} color={palette.heading} />
            </Pressable>
            <Text
              style={[
                editorStyles.headerLabel,
                {
                  color: palette.heading,
                  textShadowColor: palette.textShadow,
                  textShadowOffset: { width: 0, height: 1 },
                  textShadowRadius: 4,
                },
              ]}
            >
              {editTarget ? "Edit Note" : "New Note"}
            </Text>
            <View style={{ width: 36 }} />
          </View>
        </ImageBackground>

        {/* form */}
        <NoteForm
          titleValue={formTitle}
          bodyValue={formBody}
          onTitleChange={setFormTitle}
          onBodyChange={setFormBody}
          onSavePress={handleSave}
          onBackPress={handleBack}
          palette={palette}
          isEditing={editTarget !== null}
        />
      </SafeAreaView>
    );
  }

  /* ───────────────── LISTING SCREEN ───────────────── */

  return (
    <SafeAreaView style={[screenStyles.root, { backgroundColor: palette.bg }]}>
      {/* header */}
      <View style={[listingStyles.header, { paddingHorizontal: horizontalPad }]}>
        <Text
          style={[
            listingStyles.title,
            {
              color: palette.heading,
              textShadowColor: palette.textShadow,
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 5,
            },
          ]}
        >
          My Notes
        </Text>
        <ThemeToggle
          isDark={darkModeOn}
          onToggle={setDarkModeOn}
          palette={palette}
        />
      </View>

      {/* search */}
      <View style={{ paddingHorizontal: horizontalPad, marginBottom: 14 }}>
        <SearchField
          query={searchText}
          onQueryChange={setSearchText}
          palette={palette}
        />
      </View>

      {/* notes list */}
      <FlatList
        data={visibleNotes}
        numColumns={columnCount}
        key={`cols-${columnCount}`}
        renderItem={({ item }) => (
          <View
            style={[
              listingStyles.cardWrap,
              columnCount === 2 && { flex: 0.5 },
            ]}
          >
            <NoteCard
              noteTitle={item.title}
              notePreview={item.body}
              createdAt={item.timestamp}
              palette={palette}
              onCardPress={() => openEditNote(item)}
            />
          </View>
        )}
        keyExtractor={(item) => String(item.id)}
        style={listingStyles.list}
        contentContainerStyle={[
          listingStyles.listContent,
          { paddingHorizontal: horizontalPad },
        ]}
        ListEmptyComponent={
          <View style={listingStyles.emptyWrap}>
            <Ionicons name="document-text-outline" size={48} color={palette.muted} />
            <Text style={[listingStyles.emptyText, { color: palette.muted }]}>
              No notes yet — tap + to create one
            </Text>
          </View>
        }
      />

      {/* floating action button */}
      <Pressable
        onPress={openNewNote}
        android_ripple={{ color: "rgba(255,255,255,0.3)", borderless: true }}
        style={({ pressed }) => [
          listingStyles.fab,
          {
            backgroundColor: palette.accent,
            elevation: 6,
          },
          pressed && { transform: [{ scale: 0.92 }] },
        ]}
      >
        <Ionicons name="add" size={28} color={palette.accentText} />
      </Pressable>
    </SafeAreaView>
  );
}

/* ───────────────── stylesheets ───────────────── */

const screenStyles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

const listingStyles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 18,
    paddingBottom: 14,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    fontFamily: "Poppins_700Bold",
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 90,
    gap: 14,
  },
  cardWrap: {
    flex: 1,
    paddingHorizontal: 4,
  },
  emptyWrap: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    gap: 14,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: "Poppins_400Regular",
    textAlign: "center",
  },
  fab: {
    position: "absolute",
    bottom: 28,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
});

const editorStyles = StyleSheet.create({
  headerImage: {
    height: 120,
    justifyContent: "flex-end",
  },
  headerOverlay: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 14,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  headerBackBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  headerLabel: {
    fontSize: 20,
    fontWeight: "700",
    fontFamily: "Poppins_700Bold",
  },
});