import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useEffect, useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

import { ThemeContext } from "../../src/context/ThemeContext";
import { globalStyles } from "../../src/styles/globalStyles";
import { DATA_KEYS } from "../../src/utils/dataKeys";
import { loadData, saveData } from "../../src/utils/storage";

export default function ExercisePage() {
  const navigation = useNavigation<any>();
  const { theme } = useContext(ThemeContext);

  const [duration, setDuration] = useState("");
  const [type, setType] = useState("");

  const [currentExercise, setCurrentExercise] = useState<any | null>(null);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    loadCurrent();
    loadHistory();
  }, []);

  const loadCurrent = async () => {
    const saved = await loadData<any>(DATA_KEYS.EXERCISE);
    if (saved) setCurrentExercise(saved);
  };

  const loadHistory = async () => {
    const saved = await loadData<any[]>(DATA_KEYS.EXERCISE_HISTORY);
    setHistory(saved?.data || []);
  };

  const saveExercise = async () => {
    if (!duration) return;

    const now = new Date();
    const entry = {
      date: now.toISOString().split("T")[0],
      time: now.toLocaleTimeString(),
      duration: Number(duration),
      type: type || "General Exercise",
    };

    // Save current
    await saveData(DATA_KEYS.EXERCISE, entry);

    // Save history
    const updatedHistory = [...history, entry];
    await saveData(DATA_KEYS.EXERCISE_HISTORY, updatedHistory);

    setCurrentExercise(entry);
    setHistory(updatedHistory);

    // Clear inputs
    setDuration("");
    setType("");
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={[globalStyles.screen, { paddingTop: 50 }]}
    >
      {/* MENU BUTTON */}
      <TouchableOpacity onPress={() => navigation.openDrawer()} style={globalStyles.menuButton}>
        <Ionicons name="menu" size={28} color={theme.text} />
      </TouchableOpacity>

      <Text style={[globalStyles.title, { color: theme.text }]}>Exercise Tracking</Text>

      {/* CURRENT VALUE */}
      <View style={[globalStyles.sectionBox, { borderColor: theme.border }]}>
        <Text style={[globalStyles.label, { color: theme.text }]}>Last Exercise:</Text>

        {currentExercise ? (
          <>
            <Text style={[globalStyles.value, { color: theme.primary }]}>
              {currentExercise.duration} minutes
            </Text>
            <Text style={[globalStyles.label, { color: theme.text }]}>
              Type: {currentExercise.type}
            </Text>
            <Text style={[globalStyles.label, { color: theme.text }]}>
              {currentExercise.date} — {currentExercise.time}
            </Text>
          </>
        ) : (
          <Text style={[globalStyles.label, { color: theme.text }]}>No exercise recorded yet.</Text>
        )}
      </View>

      {/* INPUTS */}
      <TextInput
        style={[
          globalStyles.input,
          {
            backgroundColor: theme.inputBackground,
            color: theme.text,
            borderColor: theme.border,
          },
        ]}
        placeholder="Duration in minutes"
        placeholderTextColor={theme.inputPlaceholder}
        value={duration}
        keyboardType="numeric"
        onChangeText={setDuration}
      />

      <TextInput
        style={[
          globalStyles.input,
          {
            backgroundColor: theme.inputBackground,
            color: theme.text,
            borderColor: theme.border,
          },
        ]}
        placeholder="Exercise type (Running, Gym, etc)"
        placeholderTextColor={theme.inputPlaceholder}
        value={type}
        onChangeText={setType}
      />

      {/* SAVE BUTTON */}
      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: theme.primary }]}
        onPress={saveExercise}
      >
        <Text style={[globalStyles.buttonText, { color: "#fff" }]}>Save Exercise</Text>
      </TouchableOpacity>

      {/* HISTORY */}
      <Text style={[globalStyles.subTitle, { color: theme.text, marginTop: 25 }]}>History</Text>

      {history.length === 0 ? (
        <Text style={[globalStyles.label, { color: theme.text, marginTop: 10 }]}>
          No exercise history yet.
        </Text>
      ) : (
        history.map((item, index) => (
          <View
            key={index}
            style={[
              globalStyles.sectionBox,
              { marginTop: 10, borderColor: theme.border },
            ]}
          >
            <Text style={[globalStyles.label, { color: theme.text }]}>
              {item.date} — {item.time}
            </Text>
            <Text style={[globalStyles.value, { color: theme.primary }]}>
              {item.duration} minutes
            </Text>
            <Text style={[globalStyles.label, { color: theme.text }]}>
              Type: {item.type}
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}
