import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AppEntry({ navigation }) {
  const [initialScreen, setInitialScreen] = useState(null);

  useEffect(() => {
    const checkFirstLaunch = async () => {
      const hasLaunched = await AsyncStorage.getItem("hasLaunched");
      if (hasLaunched === null) {
        // First launch
        await AsyncStorage.setItem("hasLaunched", "true");
        setInitialScreen("SplashScreen");
      } else {
        // Not first launch
        setInitialScreen("Login");
      }
    };
    checkFirstLaunch();
  }, []);

  useEffect(() => {
    if (initialScreen) {
      navigation.replace(initialScreen); // Replaces current screen in stack
    }
  }, [initialScreen]);

  return null;
}
