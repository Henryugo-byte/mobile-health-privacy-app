import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

import { ThemeContext } from "../../src/context/ThemeContext";
import { globalStyles } from "../../src/styles/globalStyles";
import { buildInsights, collectInsightsData } from "../../src/utils/insights";

export default function InsightsPage() {
  const navigation = useNavigation<any>();
  const { theme } = useContext(ThemeContext);

  const [insights, setInsights] = useState<string[] | null>(null);

  useEffect(() => {
    const load = async () => {
      const data = await collectInsightsData();
      const messages = buildInsights(data);
      setInsights(messages);
    };
    load();
  }, []);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={[globalStyles.screen, { paddingTop: 50 }]}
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
        Daily Insights
      </Text>

      {!insights ? (
        <ActivityIndicator size="large" color={theme.primary} />
      ) : (
        insights.map((msg, index) => (
          <View
            key={index}
            style={[
              globalStyles.sectionBox,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
                marginBottom: 15,
              },
            ]}
          >
            <Text style={{ color: theme.text, fontSize: 16, lineHeight: 22 }}>
              {msg}
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}
