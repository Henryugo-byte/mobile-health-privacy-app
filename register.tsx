import { useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import ErrorBox from "../components/ErrorBox";
import PasswordInput from "../components/PasswordInput";
import { ThemeContext } from "../src/context/ThemeContext";
import { globalStyles } from "../src/styles/globalStyles";
import { DATA_KEYS } from "../src/utils/dataKeys";
import { saveData } from "../src/utils/storage";

export default function RegisterPage() {
  const router = useRouter();
  const { theme } = useContext(ThemeContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async () => {
  setError("");

  if (!email || !password || !confirmPass) {
    setError("Please fill all fields.");
    return;
  }

  if (password !== confirmPass) {
    setError("Passwords do not match.");
    return;
  }

  const newUser = { email, password };

  await saveData(DATA_KEYS.USER, newUser);

  router.replace("/login");
};


  return (
    <View style={[globalStyles.screen, { backgroundColor: theme.background }]}>
      <Text style={[globalStyles.title, { color: theme.text }]}>
        Create Account
      </Text>

      <ErrorBox message={error} />

      <TextInput
        style={[
          globalStyles.input,
          {
            backgroundColor: theme.inputBackground,
            color: theme.text,
            borderColor: theme.border,
          },
        ]}
        placeholder="Email"
        placeholderTextColor={theme.inputPlaceholder}
        value={email}
        onChangeText={setEmail}
      />

      <PasswordInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
      />

      <PasswordInput
        placeholder="Confirm Password"
        value={confirmPass}
        onChangeText={setConfirmPass}
      />

      <TouchableOpacity
        onPress={handleRegister}
        style={[globalStyles.button, { backgroundColor: theme.primary }]}
      >
        <Text style={globalStyles.buttonText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text style={{ marginTop: 15, color: theme.primary }}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}
