import * as LocalAuthentication from "expo-local-authentication";
import { useRouter } from "expo-router";
import React, { useContext, useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

import { ThemeContext } from "../src/context/ThemeContext";
import { globalStyles } from "../src/styles/globalStyles";
import { validatePin } from "../src/utils/pin";

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    addAuthLog,
    getSecuritySettings,
} from "../src/storage/security";

const LAST_ACTIVE_KEY = "last_active_timestamp";

export default function LockScreen() {
  const router = useRouter();
  const { theme } = useContext(ThemeContext);

  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [useBiometrics, setUseBiometrics] = useState(true);
  const [autoLockTimeout, setAutoLockTimeout] = useState<number>(300);
  const [biometricAvailable, setBiometricAvailable] = useState(false);

  // -------------------------------------------------------------
  // 1. Load settings + check if auto-lock is required
  // -------------------------------------------------------------
  useEffect(() => {
    (async () => {
      const settings = await getSecuritySettings();
      setUseBiometrics(settings.useBiometrics);
      setAutoLockTimeout(settings.autoLockTimeout);

      const bio = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      setBiometricAvailable(bio && enrolled);

      const shouldLock = await checkAutoLock(settings.autoLockTimeout);
      if (!shouldLock) {
        // Skip lock screen entirely
        router.replace("/(drawer)/home");
      }
    })();
  }, []);

  // -------------------------------------------------------------
  // Auto-lock validation
  // -------------------------------------------------------------
  async function checkAutoLock(timeout: number) {
    const last = await AsyncStorage.getItem(LAST_ACTIVE_KEY);
    if (!last) return true; // first time → lock

    if (timeout === -1) return false; // never auto-lock

    const lastMs = parseInt(last, 10);
    const now = Date.now();
    const diff = (now - lastMs) / 1000; // seconds

    const needsLock = diff > timeout;

    if (needsLock) {
      await addAuthLog({ type: "auto_lock_triggered" });
    }
    return needsLock;
  }

  // -------------------------------------------------------------
  // 2. Biometric optional unlock (auto triggered)
  // -------------------------------------------------------------
  useEffect(() => {
    if (useBiometrics && biometricAvailable) {
      authenticateBiometric();
    }
  }, [useBiometrics, biometricAvailable]);

  async function authenticateBiometric() {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Unlock your health app",
        fallbackLabel: "Use PIN",
      });

      if (result.success) {
        await addAuthLog({ type: "unlock_success", method: "biometric" });
        await markUserActive();
        router.replace("/(drawer)/home");
      }
    } catch (e) {
      console.log("Biometric auth failed", e);
    }
  }

  // -------------------------------------------------------------
  // 3. PIN unlock
  // -------------------------------------------------------------
  const unlock = async () => {
    const ok = await validatePin(pin);

    if (!ok) {
      setError("Incorrect PIN");
      await addAuthLog({ type: "unlock_fail", method: "pin" });
      return;
    }

    await addAuthLog({ type: "unlock_success", method: "pin" });
    await markUserActive();
    router.replace("/(drawer)/home");
  };

  async function markUserActive() {
    await AsyncStorage.setItem(LAST_ACTIVE_KEY, Date.now().toString());
  }

  // -------------------------------------------------------------
  // UI
  // -------------------------------------------------------------
  return (
    <View style={[globalStyles.screen, { backgroundColor: theme.background }]}>

      <Text style={[globalStyles.title, { color: theme.text }]}>Unlock App</Text>

      {useBiometrics && biometricAvailable ? (
        <Text style={{ color: theme.text, marginBottom: 20 }}>
          Try FaceID / Fingerprint or use PIN below
        </Text>
      ) : (
        <Text style={{ color: theme.text, marginBottom: 20 }}>
          Enter your PIN
        </Text>
      )}

      {error ? (
        <Text style={{ color: "red", marginBottom: 10 }}>{error}</Text>
      ) : null}

      <TextInput
        style={[
          globalStyles.input,
          { borderColor: theme.border, color: theme.text },
        ]}
        placeholder="4-digit PIN"
        placeholderTextColor={theme.inputPlaceholder}
        keyboardType="numeric"
        maxLength={4}
        value={pin}
        onChangeText={setPin}
      />

      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: theme.primary }]}
        onPress={unlock}
      >
        <Text style={globalStyles.buttonText}>Unlock</Text>
      </TouchableOpacity>

    </View>
  );
}
