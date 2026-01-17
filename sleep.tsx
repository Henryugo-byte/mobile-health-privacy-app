import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useEffect, useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

import { ThemeContext } from "../../src/context/ThemeContext";
import { globalStyles } from "../../src/styles/globalStyles";
import { DATA_KEYS } from "../../src/utils/dataKeys";
import { loadData, saveData } from "../../src/utils/storage";

export default function SleepPage() {
  const navigation = useNavigation<any>();
  const { theme } = useContext(ThemeContext);

  const [hours, setHours] = useState("");
  const [currentSleep, setCurrentSleep] = useState<any | null>(null);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    loadCurrent();
    loadHistory();
  }, []);

  /** Load latest sleep value */
  const loadCurrent = async () => {
    const saved = await loadData<any>(DATA_KEYS.SLEEP);
    if (saved?.data) setCurrentSleep(saved.data);
  };

  /** Load sleep history */
  const loadHistory = async () => {
    const saved = await loadData<any>(DATA_KEYS.SLEEP_HISTORY);
    setHistory(saved?.data || []);
  };

  /** Save sleep entry */
  const saveSleep = async () => {
    if (!hours) return;

    const now = new Date();
    const entry = {
      date: now.toISOString().split("T")[0],
      time: now.toLocaleTimeString(),
      hours: Number(hours),
    };

    // Save current (overwrite)
    await saveData(DATA_KEYS.SLEEP, {
      data: entry,
      updatedAt: now.toISOString(),
    });

    // Save history (append)
    const updatedHistory = [...history, entry];

    await saveData(DATA_KEYS.SLEEP_HISTORY, {
      data: updatedHistory,
      updatedAt: now.toISOString(),
    });

    setCurrentSleep(entry);
    setHistory(updatedHistory);
    setHours("");
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={[globalStyles.screen, { paddingTop: 50 }]}
    >
      {/* MENU BUTTON */}
      <TouchableOpacity
        onPress={() => navigation.openDrawer()}
        style={globalStyles.menuButton}
      >
        <Ionicons name="menu" size={28} color={theme.text} />
      </TouchableOpacity>

      {/* PAGE TITLE */}
      <Text style={[globalStyles.title, { color: theme.text }]}>
        Sleep Tracking
      </Text>

      {/* CURRENT SLEEP */}
      <View
        style={[
          globalStyles.sectionBox,
          { borderColor: theme.border, backgroundColor: theme.card },
        ]}
      >
        <Text style={[globalStyles.label, { color: theme.text }]}>
          Last Recorded:
        </Text>

        {currentSleep ? (
          <>
            <Text style={[globalStyles.value, { color: theme.primary }]}>
              {currentSleep.hours} hrs
            </Text>
            <Text style={[globalStyles.label, { color: theme.text }]}>
              {currentSleep.date} — {currentSleep.time}
            </Text>
          </>
        ) : (
          <Text style={[globalStyles.label, { color: theme.text }]}>
            No sleep recorded yet.
          </Text>
        )}
      </View>

      {/* INPUT */}
      <TextInput
        style={[
          globalStyles.input,
          { 
            backgroundColor: theme.inputBackground,
            color: theme.text,
            borderColor: theme.border 
          },
        ]}
        placeholder="Hours slept (e.g. 7.5)"
        placeholderTextColor={theme.inputPlaceholder}
        value={hours}
        onChangeText={setHours}
        keyboardType="numeric"
      />

      {/* SAVE BUTTON */}
      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: theme.primary }]}
        onPress={saveSleep}
      >
        <Text style={[globalStyles.buttonText, { color: "#fff" }]}>
          Save Sleep
        </Text>
      </TouchableOpacity>

      {/* HISTORY */}
      <Text style={[globalStyles.subTitle, { color: theme.text, marginTop: 25 }]}>
        History
      </Text>

      {history.length === 0 ? (
        <Text style={[globalStyles.label, { color: theme.text, marginTop: 10 }]}>
          No sleep history yet.
        </Text>
      ) : (
        history.map((item, index) => (
          <View
            key={index}
            style={[
              globalStyles.sectionBox,
              { 
                marginTop: 10,
                borderColor: theme.border,
                backgroundColor: theme.card 
              },
            ]}
          >
            <Text style={[globalStyles.label, { color: theme.text }]}>
              {item.date} — {item.time}
            </Text>
            <Text style={[globalStyles.value, { color: theme.primary }]}>
              {item.hours} hrs
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}
