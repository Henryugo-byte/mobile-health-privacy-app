// app/(drawer)/CustomDrawer.tsx

import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from "@react-navigation/drawer";
import { useRouter } from "expo-router";
import React, { useContext } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { ThemeContext } from "../../src/context/ThemeContext";
import { removeUser } from "../../src/utils/auth";
export default function CustomDrawer(props: any) {
  const router = useRouter();
  const { theme } = useContext(ThemeContext);

  const handleLogout = async () => {
    try {
      await removeUser();
    } catch {}
    router.replace("/login");
  };

  const styles = createStyles(theme);

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.scroll}
    >
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>johndoe@example.com</Text>
      </View>

      <View style={styles.divider} />

      {/* Drawer Items with Theme Colors */}
      <DrawerItemList
        {...props}
        // 🎨 Fix text color here
        labelStyle={{ color: theme.text }}
        activeTintColor={theme.primary}
        inactiveTintColor={theme.text}
      />

      <DrawerItem
        label="Logout"
        onPress={handleLogout}
        labelStyle={{ color: theme.text }}
      />
    </DrawerContentScrollView>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    scroll: {
      backgroundColor: theme.background,   // 🎨 Drawer background follows theme
      flex: 1,
    },
    header: {
      padding: 20,
      backgroundColor: theme.card,
      borderBottomWidth: 1,
      borderColor: theme.border,
      alignItems: "center",
    },
    avatar: {
      width: 70,
      height: 70,
      borderRadius: 35,
      marginBottom: 10,
    },
    name: {
      fontSize: 18,
      fontWeight: "700",
      color: theme.text,
    },
    email: {
      fontSize: 14,
      color: theme.text,
      marginTop: 2,
    },
    divider: {
      height: 1,
      backgroundColor: theme.border,
      marginVertical: 10,
    },
  });
