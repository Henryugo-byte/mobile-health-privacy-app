import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useContext } from "react";
import { Switch, Text, TouchableOpacity, View } from "react-native";
import { ThemeContext } from "../../src/context/ThemeContext";
import { globalStyles } from "../../src/styles/globalStyles";
import { DATA_KEYS } from "../../src/utils/dataKeys";
import { deleteData } from "../../src/utils/storage";

export default function SettingsPage() {
  const navigation = useNavigation<any>();
  const { theme, isDark, toggleTheme } = useContext(ThemeContext);

  // ⭐ ADD THIS
  const clearAllData = async () => {
    await deleteData(DATA_KEYS.USER);
    await deleteData(DATA_KEYS.PROFILE);
    await deleteData(DATA_KEYS.VITALS);
    await deleteData(DATA_KEYS.ACTIVITY);
    await deleteData(DATA_KEYS.ACTIVITY_HISTORY);
    await deleteData(DATA_KEYS.SLEEP);
    await deleteData(DATA_KEYS.SLEEP_HISTORY);
    await deleteData(DATA_KEYS.EXERCISE);
    await deleteData(DATA_KEYS.EXERCISE_HISTORY);
    await deleteData(DATA_KEYS.MEDICATION);
    await deleteData(DATA_KEYS.EMERGENCY);
    await deleteData(DATA_KEYS.SETTINGS);

    alert("All saved data cleared.");
  };

  return (
    <View style={[globalStyles.screen, { backgroundColor: theme.background }]}>

      <Ionicons
        name="menu"
        size={30}
        color={theme.text}
        onPress={() => navigation.openDrawer()}
        style={globalStyles.menuButton}
      />

      <Text style={[globalStyles.title, { color: theme.text }]}>
        Settings
      </Text>

      {/* DARK MODE SWITCH */}
      <View
        style={[
          globalStyles.sectionBox,
          { borderColor: theme.border, backgroundColor: theme.card },
        ]}
      >
        <Text style={[globalStyles.label, { color: theme.text }]}>
          Dark Mode
        </Text>

        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          thumbColor={isDark ? theme.primary : "#ccc"}
          trackColor={{ false: "#999", true: theme.primary }}
        />
      </View>

      {/* CLEAR ALL DATA */}
      <View
        style={[
          globalStyles.sectionBox,
          {
            borderColor: theme.border,
            backgroundColor: theme.card,
            marginTop: 20,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.label,
            { color: theme.text, marginBottom: 10 },
          ]}
        >
          Clear All Saved Data
        </Text>

        <TouchableOpacity
          onPress={clearAllData}
          style={[
            globalStyles.button,
            { backgroundColor: "#FF3B30" },
          ]}
        >
          <Text style={[globalStyles.buttonText]}>Clear Data</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
