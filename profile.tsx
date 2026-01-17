import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useEffect, useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity } from "react-native";

import { ThemeContext } from "../../src/context/ThemeContext";
import { globalStyles } from "../../src/styles/globalStyles";
import { DATA_KEYS } from "../../src/utils/dataKeys";
import { loadData, saveData } from "../../src/utils/storage";

export default function ProfilePage() {
  const navigation = useNavigation<any>();
  const { theme } = useContext(ThemeContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  /** Load profile data using new format */
  const loadProfile = async () => {
    const saved = await loadData<any>(DATA_KEYS.PROFILE);
    if (!saved?.data) return;

    setName(saved.data.name || "");
    setEmail(saved.data.email || "");
    setAge(saved.data.age || "");
    setGender(saved.data.gender || "");
  };

  /** Save using new structured format */
  const saveProfile = async () => {
    const profile = {
      name,
      email,
      age,
      gender,
    };

    await saveData(DATA_KEYS.PROFILE, {
      data: profile,
      updatedAt: new Date().toISOString(),
    });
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

      <Text style={[globalStyles.title, { color: theme.text }]}>Profile</Text>

      {/* INPUT: Name */}
      <TextInput
        style={[
          globalStyles.input,
          { 
            backgroundColor: theme.inputBackground,
            color: theme.text,
            borderColor: theme.border 
          },
        ]}
        placeholder="Full Name"
        placeholderTextColor={theme.inputPlaceholder}
        value={name}
        onChangeText={setName}
      />

      {/* INPUT: Email */}
      <TextInput
        style={[
          globalStyles.input,
          { 
            backgroundColor: theme.inputBackground,
            color: theme.text,
            borderColor: theme.border 
          },
        ]}
        placeholder="Email"
        placeholderTextColor={theme.inputPlaceholder}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      {/* INPUT: Age */}
      <TextInput
        style={[
          globalStyles.input,
          { 
            backgroundColor: theme.inputBackground,
            color: theme.text,
            borderColor: theme.border 
          },
        ]}
        placeholder="Age"
        placeholderTextColor={theme.inputPlaceholder}
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />

      {/* INPUT: Gender */}
      <TextInput
        style={[
          globalStyles.input,
          { 
            backgroundColor: theme.inputBackground,
            color: theme.text,
            borderColor: theme.border 
          },
        ]}
        placeholder="Gender (Male / Female / Other)"
        placeholderTextColor={theme.inputPlaceholder}
        value={gender}
        onChangeText={setGender}
      />

      {/* SAVE BUTTON */}
      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: theme.primary }]}
        onPress={saveProfile}
      >
        <Text style={[globalStyles.buttonText, { color: "#fff" }]}>
          Save Profile
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
