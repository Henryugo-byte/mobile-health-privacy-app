import React, { useContext } from "react";
import { ScrollView, Text } from "react-native";
import { ThemeContext } from "../src/context/ThemeContext";
import { globalStyles } from "../src/styles/globalStyles";

export default function PrivacyPolicy() {
  const { theme } = useContext(ThemeContext);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={[globalStyles.screen, { paddingTop: 60 }]}
    >
      <Text style={[globalStyles.title, { color: theme.text }]}>
        Privacy Policy
      </Text>

      <Text style={{ color: theme.text, lineHeight: 22, marginTop: 10 }}>
        Your app collects *no personal data outside your device*. 
        All health information is stored locally using encrypted storage.
        
        No cloud storage.  
        No analytics.  
        No third-party tracking.  

        You can delete all your data anytime through the Privacy Dashboard.
      </Text>
    </ScrollView>
  );
}
