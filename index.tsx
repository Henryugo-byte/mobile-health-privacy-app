import { Redirect } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { DATA_KEYS } from "../src/utils/dataKeys";
import { getPinHash } from "../src/utils/pin";
import { loadData } from "../src/utils/storage";

export default function Index() {
  const [route, setRoute] = useState<string | null>(null);

  useEffect(() => {
    const checkFlow = async () => {
      // 1) Policy
      const accepted = await loadData(DATA_KEYS.POLICY_ACCEPTED);
      if (!accepted) {
        setRoute("policy");
        return;
      }

      // 2) PIN
      const pin = await getPinHash();
      if (!pin) {
        setRoute("create-pin");
        return;
      }

      // 3) Lock screen
      setRoute("lock");
    };

    checkFlow();
  }, []);

  if (!route) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const routeMap: Record<string, any> = {
    policy: "/policy",
    "create-pin": "/create-pin",
    lock: "/lock",
  };

  return <Redirect href={routeMap[route]} />;
}
