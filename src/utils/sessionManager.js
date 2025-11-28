import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useRef, useState } from "react";
import { AppState, View } from "react-native";
import {
  AgentCodeDataVar,
  AgentCodeState,
  SessionIdState,
  TokenState,
} from "../../apollo/GlobalState";
// import Loader from "../components/Loader";
import { logoutApi } from "../components/ProfileComponents/ProfileTopViewModal/logoutApi";

const SessionManager = ({ children }) => {
  const TIMEOUT = 45 * 60 * 1000; // 45 minutes
  const timerRef = useRef(null);
  const appState = useRef("active");
  const [lastActive, setLastActive] = useState(Date.now());
  const [hasInitialized, setHasInitialized] = useState(false);
  const navigation = useNavigation();
  const GRACE_PERIOD = 120000;
  // const [isLoading, setIsLoading] = useState(false);
  // const [loadMssg, setLoadMssg] = useState("Logging out...");

  // 🚀 Global logout function with API
  const logout = async () => {
    try {
      // setIsLoading(true);
      // setLoadMssg("Logging out...");

      const sessionId =
        SessionIdState() || (await AsyncStorage.getItem("sessionId"));
      const agentCode = AgentCodeState();

      if (sessionId && agentCode) {
        await logoutApi(sessionId, agentCode);
        console.log("🕒 Session expired, logout API called:", sessionId);
      }

      // Clear global state & storage
      SessionIdState("");
      TokenState("");
      AgentCodeState("");
      AgentCodeDataVar({});
      await AsyncStorage.multiRemove(["AgentFirstName", "sessionId", "token"]);

      // Navigate to login after small delay
      setTimeout(() => {
        // setIsLoading(false);
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
      }, 600);
    } catch (error) {
      console.error("❌ Logout failed:", error);
      // setIsLoading(false);
    }
  };

  // ✅ Reset inactivity timer
  const resetTimer = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      console.log("🕓 45-minute inactivity detected → Logging out");
      logout();
    }, TIMEOUT);
    setLastActive(Date.now());
  };

  useEffect(() => {
    const handleAppStateChange = (nextState) => {
      console.log("📱 AppState changed:", appState.current, "→", nextState);

      // Skip the first appState event (which fires on app launch)
      if (!hasInitialized) {
        appState.current = nextState;
        setHasInitialized(true);
        resetTimer();
        return;
      }

      // Going to background
      if (
        appState.current === "active" &&
        nextState.match(/inactive|background/)
      ) {
        setLastActive(Date.now());
      }

      // Coming to foreground
      if (
        appState.current.match(/inactive|background/) &&
        nextState === "active"
      ) {
        const inactiveDuration = Date.now() - lastActive;
        console.log("⏱️ Inactive duration:", inactiveDuration);

        if (inactiveDuration < GRACE_PERIOD) {
          console.log("📁 Ignoring short background (file picker/upload)");
          resetTimer();
        } else if (inactiveDuration > TIMEOUT) {
          console.log("🚪 Session expired, logging out...");
          logout();
        } else {
          console.log("🔄 App resumed — resetting timer");
          resetTimer();
        }
      }

      appState.current = nextState;
    };

    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange
    );

    resetTimer(); // Start timer on mount

    return () => {
      clearTimeout(timerRef.current);
      subscription.remove();
    };
  }, [hasInitialized]);

  return (
    <>
      <View style={{ flex: 1 }} onTouchStart={resetTimer}>
        {children}
      </View>
      {/* {isLoading && <Loader loading={true} text={loadMssg} />} */}
    </>
  );
};

export default SessionManager;
