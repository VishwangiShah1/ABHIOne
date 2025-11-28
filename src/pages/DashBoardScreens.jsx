import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../utils/commonStyle";
import Dashboard from "../components/Dashboard";
import { StatusBar } from "expo-status-bar";

const DashBoardScreens = () => {
  return (
    <SafeAreaView style={styles.safeAreaView}>
      <StatusBar style="dark" backgroundColor="#f0f0f0" />
      <Dashboard />
    </SafeAreaView>
  );
};

export default DashBoardScreens;
