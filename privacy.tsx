import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useEffect, useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { ThemeContext } from "../../src/context/ThemeContext";
import { globalStyles } from "../../src/styles/globalStyles";
import { DATA_KEYS } from "../../src/utils/dataKeys";
import { formatTime } from "../../src/utils/globalUtils";
import { deleteData, loadData } from "../../src/utils/storage";

export default function PrivacyPage() {
  const navigation = useNavigation<any>();
  const { theme } = useContext(ThemeContext);

  const [timestamps, setTimestamps] = useState({
    profile: "---",
    vitals: "---",
    vitalsHistory: "---",
    activity: "---",
    activityHistory: "---",
    sleep: "---",
    sleepHistory: "---",
    exercise: "---",
    exerciseHistory: "---",
    medication: "---",
    emergency: "---",
    settings: "---",
  });

  useEffect(() => {
    loadAllTimestamps();
  }, []);

  const loadTimestamp = async (key: string) => {
    const item = await loadData(key);
    return formatTime(item?.updatedAt);
  };

  const loadAllTimestamps = async () => {
    setTimestamps({
      profile: await loadTimestamp(DATA_KEYS.PROFILE),

      vitals: await loadTimestamp(DATA_KEYS.VITALS),
      vitalsHistory: await loadTimestamp(DATA_KEYS.VITALS_HISTORY),

      activity: await loadTimestamp(DATA_KEYS.ACTIVITY),
      activityHistory: await loadTimestamp(DATA_KEYS.ACTIVITY_HISTORY),

      sleep: await loadTimestamp(DATA_KEYS.SLEEP),
      sleepHistory: await loadTimestamp(DATA_KEYS.SLEEP_HISTORY),

      exercise: await loadTimestamp(DATA_KEYS.EXERCISE),
      exerciseHistory: await loadTimestamp(DATA_KEYS.EXERCISE_HISTORY),

      medication: await loadTimestamp(DATA_KEYS.MEDICATION),
      emergency: await loadTimestamp(DATA_KEYS.EMERGENCY),
      settings: await loadTimestamp(DATA_KEYS.SETTINGS),
    });
  };

  const clearCategory = async (key: string) => {
    await deleteData(key);
    loadAllTimestamps();
  };

  const clearAll = () =>
    Alert.alert("Confirm", "This will delete ALL saved health data", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        onPress: async () => {
          for (let key of Object.values(DATA_KEYS)) {
            await deleteData(key);
          }
          loadAllTimestamps();
        },
        style: "destructive",
      },
    ]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={globalStyles.screen}
    >
      {/* Menu Button */}
      <Ionicons
        name="menu"
        size={30}
        color={theme.text}
        onPress={() => navigation.openDrawer()}
        style={globalStyles.menuButton}
      />

      <Text style={[globalStyles.title, { color: theme.text }]}>
        Privacy Dashboard
      </Text>

      <Text style={[globalStyles.subTitle, { color: theme.text }]}>
        Your data is stored locally on this device only.
      </Text>

      {[
        { label: "Profile", key: DATA_KEYS.PROFILE, time: timestamps.profile },

        { label: "Vitals (Current)", key: DATA_KEYS.VITALS, time: timestamps.vitals },
        { label: "Vitals History", key: DATA_KEYS.VITALS_HISTORY, time: timestamps.vitalsHistory },

        { label: "Activity (Today)", key: DATA_KEYS.ACTIVITY, time: timestamps.activity },
        { label: "Activity History", key: DATA_KEYS.ACTIVITY_HISTORY, time: timestamps.activityHistory },

        { label: "Sleep (Last)", key: DATA_KEYS.SLEEP, time: timestamps.sleep },
        { label: "Sleep History", key: DATA_KEYS.SLEEP_HISTORY, time: timestamps.sleepHistory },

        { label: "Exercise (Last)", key: DATA_KEYS.EXERCISE, time: timestamps.exercise },
        { label: "Exercise History", key: DATA_KEYS.EXERCISE_HISTORY, time: timestamps.exerciseHistory },

        { label: "Medications", key: DATA_KEYS.MEDICATION, time: timestamps.medication },
        { label: "Emergency Contacts", key: DATA_KEYS.EMERGENCY, time: timestamps.emergency },
        { label: "App Settings", key: DATA_KEYS.SETTINGS, time: timestamps.settings },
      ].map((item) => (
        <View
          key={item.label}
          style={[
            globalStyles.sectionBox,
            { borderColor: theme.border, backgroundColor: theme.card },
          ]}
        >
          <Text style={[globalStyles.label, { color: theme.text }]}>
            {item.label}
          </Text>

          <Text style={[globalStyles.value, { color: theme.text }]}>
            Last updated: {item.time}
          </Text>

          <TouchableOpacity
            onPress={() => clearCategory(item.key)}
            style={[
              globalStyles.button,
              { backgroundColor: theme.primary, marginTop: 10 },
            ]}
          >
            <Text style={globalStyles.buttonText}>Clear {item.label}</Text>
          </TouchableOpacity>
        </View>
      ))}

      {/* CLEAR ALL */}
      <TouchableOpacity
        onPress={clearAll}
        style={[globalStyles.button, { backgroundColor: "#FF3B30", marginTop: 30 }]}
      >
        <Text style={globalStyles.buttonText}>Clear All Data</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
