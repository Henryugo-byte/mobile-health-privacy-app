import { createDrawerNavigator } from "@react-navigation/drawer";
import { useContext } from "react";
import { ThemeContext } from "../../src/context/ThemeContext";

import ActivityPage from "./activity";
import CustomDrawer from "./CustomDrawer";
import EmergencyPage from "./emergency";
import ExercisePage from "./exercise";
import HomePage from "./home";
import InsightsPage from "./insights";
import MedicationPage from "./medication";
import PrivacyPage from "./privacy"; // ← IMPORTANT
import ProfilePage from "./profile";
import SettingsPage from "./settings";
import SleepPage from "./sleep";
import VitalsPage from "./vitals";

const Drawer = createDrawerNavigator();

export default function DrawerLayout() {
  const { theme } = useContext(ThemeContext);

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: theme.background,
        },
        drawerLabelStyle: {
          color: theme.text,
          fontSize: 16,
          marginLeft: -10,
        },
        drawerActiveTintColor: theme.primary,
        drawerInactiveTintColor: theme.text,
        drawerActiveBackgroundColor: theme.card,
      }}
    >
      <Drawer.Screen name="home" component={HomePage} options={{ title: "Dashboard" }} />
      <Drawer.Screen name="sleep" component={SleepPage} options={{ title: "Sleep" }} />
      <Drawer.Screen name="exercise" component={ExercisePage} options={{ title: "Exercise" }} />
      <Drawer.Screen name="vitals" component={VitalsPage} options={{ title: "Vitals" }} />
      <Drawer.Screen name="activity" component={ActivityPage} options={{ title: "Activity" }} />
      <Drawer.Screen name="medication" component={MedicationPage} options={{ title: "Medication" }} />
      <Drawer.Screen name="insights" component={InsightsPage} options={{ title: "Insights" }} />
      <Drawer.Screen name="emergency" component={EmergencyPage} options={{ title: "Emergency" }} />
      <Drawer.Screen name="profile" component={ProfilePage} options={{ title: "Profile" }} />
      <Drawer.Screen name="settings" component={SettingsPage} options={{ title: "Settings" }} />

      {/* ✅ Add Privacy Here */}
      <Drawer.Screen
        name="privacy"
        component={PrivacyPage}
        options={{ title: "Privacy Dashboard" }}
      />
    </Drawer.Navigator>
  );
}
