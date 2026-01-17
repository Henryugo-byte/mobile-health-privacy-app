import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useEffect, useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

import { ThemeContext } from "../../src/context/ThemeContext";
import { globalStyles } from "../../src/styles/globalStyles";
import { DATA_KEYS } from "../../src/utils/dataKeys";
import { loadData, saveData } from "../../src/utils/storage";

export default function VitalsPage() {
  const navigation = useNavigation<any>();
  const { theme } = useContext(ThemeContext);

  const [heartRate, setHeartRate] = useState("");
  const [systolic, setSystolic] = useState("");
  const [diastolic, setDiastolic] = useState("");

  const [currentVitals, setCurrentVitals] = useState<any | null>(null);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    loadCurrent();
    loadHistory();
  }, []);

  /** Load current vitals */
  const loadCurrent = async () => {
    const saved = await loadData<any>(DATA_KEYS.VITALS);
    if (saved?.data) setCurrentVitals(saved.data);
  };

  /** Load vitals history */
  const loadHistory = async () => {
  const saved = await loadData(DATA_KEYS.VITALS_HISTORY);
  setHistory(saved?.data || []);   // FIX
};


  /** Save new vitals entry */
  const saveVitals = async () => {
    if (!heartRate || !systolic || !diastolic) return;

    const now = new Date();
    const entry = {
      date: now.toISOString().split("T")[0],
      time: now.toLocaleTimeString(),
      heartRate: Number(heartRate),
      systolic: Number(systolic),
      diastolic: Number(diastolic),
    };

    // Save current vitals (overwrite)
    await saveData(DATA_KEYS.VITALS, {
      data: entry,
      updatedAt: now.toISOString(),
    });

    // Save history (append)
    const updatedHistory = [...history, entry];

    await saveData(DATA_KEYS.VITALS_HISTORY, {
      data: updatedHistory,
      updatedAt: now.toISOString(),
    });

    setCurrentVitals(entry);
    setHistory(updatedHistory);

    setHeartRate("");
    setSystolic("");
    setDiastolic("");
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={[globalStyles.screen, { paddingTop: 50 }]}
    >
      {/* Menu Button */}
      <TouchableOpacity
        onPress={() => navigation.openDrawer()}
        style={globalStyles.menuButton}
      >
        <Ionicons name="menu" size={28} color={theme.text} />
      </TouchableOpacity>

      <Text style={[globalStyles.title, { color: theme.text }]}>
        Vitals
      </Text>

      {/* CURRENT VITALS */}
      <View
        style={[
          globalStyles.sectionBox,
          { borderColor: theme.border, backgroundColor: theme.card },
        ]}
      >
        <Text style={[globalStyles.label, { color: theme.text }]}>
          Last Recorded:
        </Text>

        {currentVitals ? (
          <>
            <Text style={[globalStyles.value, { color: theme.primary }]}>
              HR: {currentVitals.heartRate} bpm
            </Text>
            <Text style={[globalStyles.value, { color: theme.primary }]}>
              BP: {currentVitals.systolic}/{currentVitals.diastolic} mmHg
            </Text>
            <Text style={[globalStyles.label, { color: theme.text }]}>
              {currentVitals.date} — {currentVitals.time}
            </Text>
          </>
        ) : (
          <Text style={[globalStyles.label, { color: theme.text }]}>
            No vitals recorded yet.
          </Text>
        )}
      </View>

      {/* INPUTS */}
      <TextInput
        style={[
          globalStyles.input,
          { backgroundColor: theme.inputBackground, color: theme.text, borderColor: theme.border },
        ]}
        placeholder="Heart Rate (bpm)"
        placeholderTextColor={theme.inputPlaceholder}
        keyboardType="numeric"
        value={heartRate}
        onChangeText={setHeartRate}
      />

      <TextInput
        style={[
          globalStyles.input,
          { backgroundColor: theme.inputBackground, color: theme.text, borderColor: theme.border },
        ]}
        placeholder="Systolic BP"
        placeholderTextColor={theme.inputPlaceholder}
        keyboardType="numeric"
        value={systolic}
        onChangeText={setSystolic}
      />

      <TextInput
        style={[
          globalStyles.input,
          { backgroundColor: theme.inputBackground, color: theme.text, borderColor: theme.border },
        ]}
        placeholder="Diastolic BP"
        placeholderTextColor={theme.inputPlaceholder}
        keyboardType="numeric"
        value={diastolic}
        onChangeText={setDiastolic}
      />

      {/* SAVE */}
      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: theme.primary }]}
        onPress={saveVitals}
      >
        <Text style={[globalStyles.buttonText, { color: "#fff" }]}>
          Save Vitals
        </Text>
      </TouchableOpacity>

      {/* HISTORY */}
      <Text style={[globalStyles.subTitle, { color: theme.text, marginTop: 25 }]}>
        History
      </Text>

      {history.length === 0 ? (
        <Text style={[globalStyles.label, { color: theme.text, marginTop: 10 }]}>
          No vitals history yet.
        </Text>
      ) : (
        history.map((item, index) => (
          <View
            key={index}
            style={[
              globalStyles.sectionBox,
              { marginTop: 10, borderColor: theme.border, backgroundColor: theme.card },
            ]}
          >
            <Text style={[globalStyles.label, { color: theme.text }]}>
              {item.date} — {item.time}
            </Text>
            <Text style={[globalStyles.value, { color: theme.primary }]}>
              HR: {item.heartRate} bpm
            </Text>
            <Text style={[globalStyles.value, { color: theme.primary }]}>
              BP: {item.systolic}/{item.diastolic} mmHg
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}
