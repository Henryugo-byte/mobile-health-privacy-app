import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useContext, useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { ThemeContext } from "../../src/context/ThemeContext";
import { globalStyles } from "../../src/styles/globalStyles";

import { DATA_KEYS } from "../../src/utils/dataKeys";
import { loadData } from "../../src/utils/storage";

export default function HomePage() {
  const navigation = useNavigation();
  const router = useRouter();
  const { theme } = useContext(ThemeContext);

  const [lastSteps, setLastSteps] = useState<string | null>(null);
  const [lastSleep, setLastSleep] = useState<string | null>(null);
  const [lastExercise, setLastExercise] = useState<string | null>(null);

  useEffect(() => {
    loadSummaries();
  }, []);

  const loadSummaries = async () => {
    const steps = await loadData(DATA_KEYS.ACTIVITY_HISTORY);
    if (steps.data?.length > 0) {
      setLastSteps(String(steps.data.at(-1).steps));
    }

    const sleep = await loadData(DATA_KEYS.SLEEP_HISTORY);
    if (sleep.data?.length > 0) {
      setLastSleep(String(sleep.data.at(-1).hours));
    }

    const exercise = await loadData(DATA_KEYS.EXERCISE_HISTORY);
    if (exercise.data?.length > 0) {
      setLastExercise(String(exercise.data.at(-1).duration));
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View
        style={[
          globalStyles.screen,
          { backgroundColor: theme.background },
        ]}
      >
        {/* Menu Button */}
        <TouchableOpacity
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          style={[globalStyles.menuButton, { backgroundColor: theme.card }]}
        >
          <Ionicons name="menu" size={26} color={theme.text} />
        </TouchableOpacity>

        <Text style={[globalStyles.title, { color: theme.text }]}>
          Dashboard
        </Text>

        {/* CARD: Activity */}
        <TouchableOpacity
          style={[
            globalStyles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
          onPress={() => router.push("/(drawer)/activity")}
        >
          <Text style={{ color: theme.text, fontSize: 20, fontWeight: "700" }}>
            Activity
          </Text>
          <Text style={{ color: theme.text }}>
            Steps: {lastSteps ?? "No data"}
          </Text>
        </TouchableOpacity>

        {/* CARD: Sleep */}
        <TouchableOpacity
          style={[
            globalStyles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
          onPress={() => router.push("/(drawer)/sleep")}
        >
          <Text style={{ color: theme.text, fontSize: 20, fontWeight: "700" }}>
            Sleep
          </Text>
          <Text style={{ color: theme.text }}>
            Last Night: {lastSleep ? `${lastSleep} hrs` : "No data"}
          </Text>
        </TouchableOpacity>

        {/* CARD: Exercise */}
        <TouchableOpacity
          style={[
            globalStyles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
          onPress={() => router.push("/(drawer)/exercise")}
        >
          <Text style={{ color: theme.text, fontSize: 20, fontWeight: "700" }}>
            Exercise
          </Text>
          <Text style={{ color: theme.text }}>
            Last Session: {lastExercise ? `${lastExercise} min` : "No data"}
          </Text>
        </TouchableOpacity>

        {/* Card: Medication */}
        <TouchableOpacity
          style={[
            globalStyles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
          onPress={() => router.push("/(drawer)/medication")}
        >
          <Text style={{ color: theme.text, fontSize: 20, fontWeight: "700" }}>
            Medications
          </Text>
          <Text style={{ color: theme.text }}>Schedule & reminders</Text>
        </TouchableOpacity>

        {/* Card: Emergency */}
        <TouchableOpacity
          style={[
            globalStyles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
          onPress={() => router.push("/(drawer)/emergency")}
        >
          <Text style={{ color: theme.text, fontSize: 20, fontWeight: "700" }}>
            Emergency
          </Text>
          <Text style={{ color: theme.text }}>Quick contacts</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
