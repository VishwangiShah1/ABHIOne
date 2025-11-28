import analytics from "@react-native-firebase/analytics";
import { AgentCodeState } from "../../apollo/GlobalState";

export const gaCustomEvent = async (eventName, params) => {
  try {
    let paramsObj = {
      user_id: AgentCodeState(),
      timestamp: Date.now(),
      ...params,
    };
    await analytics().logEvent(eventName, { ...paramsObj });
    console.log("Custom event logged", eventName, paramsObj);
  } catch (error) {
    console.error("Error logging custom event:", error);
  }
};

export const gaScreenView = async (screenName) => {
  try {
    await analytics().logScreenView({
      screen_name: screenName,
    });
    console.log("GA screen view logged");
  } catch (error) {
    console.error("Error logging screen view:", error);
  }
};
