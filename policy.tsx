// app/_layout.tsx

import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { DATA_KEYS } from "../src/utils/dataKeys";
import { getPinHash } from "../src/utils/pin";
import { loadData } from "../src/utils/storage";

export default function RootLayout() {
  const [route, setRoute] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const accepted = await loadData(DATA_KEYS.POLICY_ACCEPTED);

      // 👇 FIRST PRIORITY: Show policy screen
      if (!accepted) {
        setRoute("policy");
        return;
      }

      // 👇 SECOND: check PIN
      const pin = await getPinHash();
      setRoute(pin ? "lock" : "create-pin");
    };

    load();
  }, []);

  if (!route) return null;

  return (
    <Stack initialRouteName={route}>
      <Stack.Screen name="policy" options={{ headerShown: false }} />
      <Stack.Screen name="privacy-policy" options={{ headerShown: false }} />
      <Stack.Screen name="terms" options={{ headerShown: false }} />
      <Stack.Screen name="create-pin" options={{ headerShown: false }} />
      <Stack.Screen name="lock" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="register" options={{ headerShown: false }} />
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
    </Stack>
  );
}
