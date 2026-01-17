import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useEffect, useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { ThemeContext } from "../../src/context/ThemeContext";
import { globalStyles } from "../../src/styles/globalStyles";
import { DATA_KEYS } from "../../src/utils/dataKeys";
import { loadData, saveData } from "../../src/utils/storage";

export default function ActivityPage() {
  const navigation = useNavigation<any>();
  const { theme } = useContext(ThemeContext);

  const [todaySteps, setTodaySteps] = useState<number>(0);
  const [inputSteps, setInputSteps] = useState("");
  const [history, setHistory] = useState<{ date: string; steps: number }[]>([]);

  // Load steps + history on mount
  useEffect(() => {
    loadSteps();
    loadHistory();
  }, []);

  const loadSteps = async () => {
    const saved = await loadData<any>(DATA_KEYS.ACTIVITY);
    if (saved?.data) {
      setTodaySteps(saved.data);
    }
  };

  const loadHistory = async () => {
    const saved = await loadData<any>(DATA_KEYS.ACTIVITY_HISTORY);
    if (saved?.data) {
      setHistory(saved.data);
    }
  };

  const addSteps = async () => {
    if (!inputSteps) return;

    const stepsNum = Number(inputSteps);
    if (isNaN(stepsNum)) return;

    const newTodaySteps = todaySteps + stepsNum;
    setTodaySteps(newTodaySteps);

    // Save current steps
    await saveData(DATA_KEYS.ACTIVITY, { data: newTodaySteps });

    // Save history entry
    const newEntry = {
      date: new Date().toISOString().slice(0, 10),
      steps: stepsNum,
    };

    const updatedHistory = [...history, newEntry];
    setHistory(updatedHistory);

    await saveData(DATA_KEYS.ACTIVITY_HISTORY, { data: updatedHistory });

    setInputSteps("");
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

      <Text style={[globalStyles.title, { color: theme.text }]}>
        Daily Activity
      </Text>

      {/* CURRENT STEPS */}
      <View
        style={[
          globalStyles.sectionBox,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[globalStyles.label, { color: theme.text }]}>
          Today’s Steps:
        </Text>

        <Text
          style={[
            globalStyles.value,
            { color: theme.primary, fontSize: 30, marginTop: 10 },
          ]}
        >
          {todaySteps}
        </Text>
      </View>

      {/* ADD STEPS */}
      <TextInput
        style={[
          globalStyles.input,
          {
            backgroundColor: theme.inputBackground,
            borderColor: theme.border,
            color: theme.text,
          },
        ]}
        placeholder="Add steps"
        placeholderTextColor={theme.inputPlaceholder}
        value={inputSteps}
        onChangeText={setInputSteps}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={[
          globalStyles.button,
          { backgroundColor: theme.primary, marginTop: 10 },
        ]}
        onPress={addSteps}
      >
        <Text style={[globalStyles.buttonText, { color: "#fff" }]}>
          Add Steps
        </Text>
      </TouchableOpacity>

      {/* HISTORY */}
      <Text
        style={[
          globalStyles.label,
          { marginTop: 25, fontSize: 18, color: theme.text },
        ]}
      >
        Steps History
      </Text>

      {history.length === 0 ? (
        <Text style={{ marginTop: 10, color: theme.text }}>
          No step records yet.
        </Text>
      ) : (
        history
          .slice()
          .reverse()
          .map((item, index) => (
            <View
              key={index}
              style={[
                globalStyles.sectionBox,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                  marginTop: 10,
                },
              ]}
            >
              <Text style={[globalStyles.label, { color: theme.text }]}>
                {item.date}
              </Text>
              <Text style={[globalStyles.value, { color: theme.primary }]}>
                {item.steps} steps
              </Text>
            </View>
          ))
      )}
    </ScrollView>
  );
}
