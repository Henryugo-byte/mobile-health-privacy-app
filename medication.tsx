import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useEffect, useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

import { ThemeContext } from "../../src/context/ThemeContext";
import { globalStyles } from "../../src/styles/globalStyles";
import { DATA_KEYS } from "../../src/utils/dataKeys";
import { loadData, saveData } from "../../src/utils/storage";

export default function MedicationPage() {
  const navigation = useNavigation<any>();
  const { theme } = useContext(ThemeContext);

  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [time, setTime] = useState("");
  const [medications, setMedications] = useState<any[]>([]);

  useEffect(() => {
    loadMeds();
  }, []);

  const loadMeds = async () => {
    const stored = await loadData<any>(DATA_KEYS.MEDICATION);

    if (stored?.data) {
      setMedications(stored.data);
    } else {
      setMedications([]);
    }
  };

  const addMedication = async () => {
    if (!name || !dosage || !time) return;

    const entry = {
      id: Date.now(),
      name,
      dosage,
      time,
      taken: false,
    };

    const updatedList = [...medications, entry];
    setMedications(updatedList);

    // FIX ⬇⬇⬇
    await saveData(DATA_KEYS.MEDICATION, { data: updatedList });

    setName("");
    setDosage("");
    setTime("");
  };

  const toggleTaken = async (id: number) => {
    const updatedList = medications.map((m) =>
      m.id === id ? { ...m, taken: !m.taken } : m
    );

    setMedications(updatedList);

    // FIX ⬇⬇⬇
    await saveData(DATA_KEYS.MEDICATION, { data: updatedList });
  };

  const deleteMedication = async (id: number) => {
    const updatedList = medications.filter((m) => m.id !== id);

    setMedications(updatedList);

    // FIX ⬇⬇⬇
    await saveData(DATA_KEYS.MEDICATION, { data: updatedList });
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={[globalStyles.screen, { paddingTop: 50 }]}
    >
      {/* Menu Button */}
      <TouchableOpacity onPress={() => navigation.openDrawer()} style={globalStyles.menuButton}>
        <Ionicons name="menu" size={28} color={theme.text} />
      </TouchableOpacity>

      <Text style={[globalStyles.title, { color: theme.text }]}>
        Medications
      </Text>

      {/* INPUT FIELDS */}
      <TextInput
        style={[
          globalStyles.input,
          {
            backgroundColor: theme.inputBackground,
            borderColor: theme.border,
            color: theme.text,
          },
        ]}
        placeholder="Medication Name"
        placeholderTextColor={theme.inputPlaceholder}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={[
          globalStyles.input,
          {
            backgroundColor: theme.inputBackground,
            borderColor: theme.border,
            color: theme.text,
          },
        ]}
        placeholder="Dosage (e.g. 500mg)"
        placeholderTextColor={theme.inputPlaceholder}
        value={dosage}
        onChangeText={setDosage}
      />

      <TextInput
        style={[
          globalStyles.input,
          {
            backgroundColor: theme.inputBackground,
            borderColor: theme.border,
            color: theme.text,
          },
        ]}
        placeholder="Time to Take (e.g. 9:00 AM)"
        placeholderTextColor={theme.inputPlaceholder}
        value={time}
        onChangeText={setTime}
      />

      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: theme.primary }]}
        onPress={addMedication}
      >
        <Text style={[globalStyles.buttonText, { color: "#fff" }]}>
          Add Medication
        </Text>
      </TouchableOpacity>

      {/* LIST */}
      <Text
        style={[
          globalStyles.subTitle,
          { color: theme.text, marginTop: 30 },
        ]}
      >
        Your Medications
      </Text>

      {medications.length === 0 ? (
        <Text style={[globalStyles.label, { color: theme.text, marginTop: 10 }]}>
          No medications added yet.
        </Text>
      ) : (
        medications.map((med) => (
          <View
            key={med.id}
            style={[
              globalStyles.sectionBox,
              { borderColor: theme.border, marginTop: 10 },
            ]}
          >
            <Text style={[globalStyles.label, { color: theme.text }]}>
              {med.name} — {med.dosage}
            </Text>
            <Text style={[globalStyles.label, { color: theme.text }]}>
              Time: {med.time}
            </Text>

            <View style={{ flexDirection: "row", marginTop: 10 }}>
              <TouchableOpacity
                style={[
                  globalStyles.button,
                  {
                    flex: 1,
                    backgroundColor: med.taken ? "#4CAF50" : theme.primary,
                    marginRight: 10,
                    paddingVertical: 10,
                  },
                ]}
                onPress={() => toggleTaken(med.id)}
              >
                <Text style={[globalStyles.buttonText, { color: "#fff" }]}>
                  {med.taken ? "Taken ✔" : "Mark as Taken"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  globalStyles.button,
                  { flex: 1, backgroundColor: "#D9534F", paddingVertical: 10 },
                ]}
                onPress={() => deleteMedication(med.id)}
              >
                <Text style={[globalStyles.buttonText, { color: "#fff" }]}>
                  Delete
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}
