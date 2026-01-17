import { useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import ErrorBox from "../components/ErrorBox";
import PasswordInput from "../components/PasswordInput";
import { ThemeContext } from "../src/context/ThemeContext";
import { globalStyles } from "../src/styles/globalStyles";
import { DATA_KEYS } from "../src/utils/dataKeys";
import { loadData } from "../src/utils/storage";

export default function LoginPage() {
  const router = useRouter();
  const { theme } = useContext(ThemeContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
  setError("");

  if (!email || !password) {
    setError("Please enter email and password.");
    return;
  }

  const saved = await loadData(DATA_KEYS.USER);

  if (!saved || !saved.data) {
    setError("Account not found. Please register.");
    return;
  }

  const user = saved.data;

  if (user.email === email && user.password === password) {
    router.replace("/(drawer)/home");
  } else {
    setError("Invalid email or password");
  }
};



  return (
    <View style={[globalStyles.screen, { backgroundColor: theme.background }]}>
      <Text style={[globalStyles.title, { color: theme.text }]}>
        Login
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

      {/* Remember Me */}
      <TouchableOpacity
        onPress={() => setRemember(!remember)}
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 15 }}
      >
        <View
          style={{
            width: 20,
            height: 20,
            borderRadius: 5,
            borderWidth: 2,
            borderColor: theme.primary,
            backgroundColor: remember ? theme.primary : "transparent",
            marginRight: 10,
          }}
        />
        <Text style={{ color: theme.text }}>Remember Me</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleLogin}
        style={[globalStyles.button, { backgroundColor: theme.primary }]}
      >
        <Text style={globalStyles.buttonText}>Login</Text>
      </TouchableOpacity>

      {/* Forgot password */}
      <TouchableOpacity onPress={() => alert("Password reset coming soon")}>
        <Text style={{ marginTop: 15, color: theme.primary }}>
          Forgot Password?
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/register")}>
        <Text style={{ marginTop: 15, color: theme.primary }}>
          Create new account
        </Text>
      </TouchableOpacity>
    </View>
  );
}
