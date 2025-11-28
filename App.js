import { ApolloProvider } from "@apollo/client";
import { AnekLatin_400Regular } from "@expo-google-fonts/anek-latin";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import analytics from "@react-native-firebase/analytics";
import crashlytics from "@react-native-firebase/crashlytics";
import { NavigationContainer } from "@react-navigation/native";
import { BlurView } from "expo-blur";
import { useFonts } from "expo-font";
import * as ScreenCapture from "expo-screen-capture";
import { usePreventScreenCapture } from "expo-screen-capture";
import { useEffect, useRef, useState } from "react";
import { AppState, Platform, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { DefaultTheme, PaperProvider } from "react-native-paper";
import Icon from "react-native-vector-icons/FontAwesome5";
import client from "./apollo/ApolloClientSetup";
import Navigation from "./src/components/Navigation/index";
import SessionManager from "./src/utils/sessionManager";

export default function App() {
  const [appState, setAppState] = useState(AppState.currentState);
  const navigationRef = useRef(null);
  const [screenshotDetected, setScreenshotDetected] = useState(false);

  const [fontsLoaded] = useFonts({
    AnekLatin_400Regular,
  });
  usePreventScreenCapture();

  useEffect(() => {
    let sub;

    // iOS only: Detect screenshot
    if (Platform.OS === "ios" && ScreenCapture.addScreenshotListener) {
      sub = ScreenCapture.addScreenshotListener(() => {
        console.log("📸 Screenshot taken!");
        setScreenshotDetected(true);

        // Hide overlay after 2 seconds
        setTimeout(() => setScreenshotDetected(false), 2000);
      });
    }

    return () => {
      if (sub && sub.remove) sub.remove();
    };
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextAppState) => {
      setAppState(nextAppState);
    });
    return () => subscription.remove();
  }, []);

  const lightTheme = {
    ...DefaultTheme,
    dark: false,
    colors: {
      ...DefaultTheme.colors,
      background: "white",
      text: "black",
    },
  };

  const routeNameRef = useRef();
  const isBackground = appState !== "active";

  // analytics events
  const eventTrack = async () => {
    try {
      await analytics().setAnalyticsCollectionEnabled(true);

      await analytics().logScreenView({
        screen_name: "ABHI Launch Screen",
        screen_class: "App.js",
      });

      analytics().logEvent("app_opened", {
        user_role: "guest",
      });

      console.log("Analytics enabled & initial screen view logged");
    } catch (error) {
      console.log("Error enabling analytics:", error);
    }
  };

  useEffect(() => {
    eventTrack();
  }, []);

  useEffect(() => {
    // Log when app starts
    crashlytics().log("App mounted.");
    console.log("crashlytics integration done..");
    // Example: force a test crash (use only in dev)
    // crashlytics().crash();
  }, []);

  return (
    <ApolloProvider client={client}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <PaperProvider theme={lightTheme}>
          <BottomSheetModalProvider>
            <NavigationContainer
              ref={navigationRef}
              onReady={async () => {
                const initialRoute = navigationRef.current?.getCurrentRoute();
                const initialName = initialRoute?.name;
                routeNameRef.current = initialName;
                if (initialName) {
                  console.log("Logging Initial Screen:", initialName);
                  await analytics().logScreenView({
                    screen_name: initialName,
                    screen_class: initialName,
                  });
                }
              }}
              onStateChange={async () => {
                const previousRouteName = routeNameRef.current;
                const currentRouteName =
                  navigationRef.current?.getCurrentRoute()?.name;

                if (
                  currentRouteName &&
                  previousRouteName !== currentRouteName
                ) {
                  console.log("Logging Screen to GA:", currentRouteName);
                  await analytics().logScreenView({
                    screen_name: currentRouteName,
                    screen_class: currentRouteName,
                  });
                  routeNameRef.current = currentRouteName;
                }
              }}
            >
              <SessionManager>
                <Navigation />
              </SessionManager>
              {/* iOS: show blur when backgrounded */}
              {isBackground && Platform.OS === "ios" && (
                <BlurView
                  intensity={100}
                  tint="light"
                  style={StyleSheet.absoluteFill}
                />
              )}

              {/* Android: show "Content Hidden" overlay */}
              {isBackground && Platform.OS === "android" && (
                <View style={styles.hiddenOverlay}>
                  <Icon name="eye-slash" size={35} color="#333" />
                  <Text style={styles.hiddenText}>App content hidden</Text>
                </View>
              )}

              {/* Custom UI overlay when screenshot detected */}
              {screenshotDetected && (
                <View style={styles.hiddenOverlay}>
                  <Icon name="eye-slash" size={35} color="#333" />
                  <Text style={styles.hiddenText}>Screenshot detected</Text>
                </View>
              )}
            </NavigationContainer>
          </BottomSheetModalProvider>
        </PaperProvider>
      </GestureHandlerRootView>
    </ApolloProvider>
  );
}

const styles = StyleSheet.create({
  hiddenOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  hiddenText: {
    color: "#555",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 12,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  overlayText: {
    color: "#555",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 12,
  },
  subText: {
    color: "#555",
    fontSize: 16,
    marginTop: 5,
  },
});
