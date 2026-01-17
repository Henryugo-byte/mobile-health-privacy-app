import { useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

import { ThemeContext } from "../src/context/ThemeContext";
import { globalStyles } from "../src/styles/globalStyles";
import { savePinHash } from "../src/utils/pin";

export default function CreatePinPage() {
  const router = useRouter();
  const { theme } = useContext(ThemeContext);

  const [pin, setPin] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSave = async () => {
    setError("");

    if (pin.length !== 4) return setError("PIN must be 4 digits.");
    if (pin !== confirm) return setError("PINs do not match.");

    await savePinHash(pin);
    router.replace("/login"); // after setup, go to login
  };

  return (
    <View style={[globalStyles.screen, { backgroundColor: theme.background }]}>
      <Text style={[globalStyles.title, { color: theme.text }]}>Create App PIN</Text>

      {error ? (
        <Text style={{ color: "red", marginBottom: 10 }}>{error}</Text>
      ) : null}

      <TextInput
        style={[globalStyles.input, { borderColor: theme.border, color: theme.text }]}
        placeholder="Enter 4-digit PIN"
        placeholderTextColor={theme.inputPlaceholder}
        keyboardType="numeric"
        maxLength={4}
        value={pin}
        onChangeText={setPin}
      />

      <TextInput
        style={[globalStyles.input, { borderColor: theme.border, color: theme.text }]}
        placeholder="Confirm PIN"
        placeholderTextColor={theme.inputPlaceholder}
        keyboardType="numeric"
        maxLength={4}
        value={confirm}
        onChangeText={setConfirm}
      />

      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: theme.primary }]}
        onPress={handleSave}
      >
        <Text style={globalStyles.buttonText}>Save PIN</Text>
      </TouchableOpacity>
    </View>
  );
}
