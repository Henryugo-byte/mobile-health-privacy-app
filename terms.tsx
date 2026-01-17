import React, { useContext } from "react";
import { ScrollView, Text } from "react-native";
import { ThemeContext } from "../src/context/ThemeContext";
import { globalStyles } from "../src/styles/globalStyles";

export default function TermsPage() {
  const { theme } = useContext(ThemeContext);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={[globalStyles.screen, { paddingTop: 60 }]}
    >
      <Text style={[globalStyles.title, { color: theme.text }]}>
        Terms & Conditions
      </Text>

      <Text style={{ color: theme.text, lineHeight: 22, marginTop: 10 }}>
        This app does not provide medical advice. 
        It is intended for personal tracking only.

        By using the app, you agree:
        - You are responsible for interpreting your data  
        - You will not treat the app as a medical device  
        - You accept all local privacy laws
      </Text>
    </ScrollView>
  );
}
