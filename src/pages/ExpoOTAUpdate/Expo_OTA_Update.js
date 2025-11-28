import * as Updates from "expo-updates";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

const UpdateAlert = () => {
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false);
  const [alertShown, setAlertShown] = useState(false);

  useEffect(() => {
    const checkForUpdates = async () => {
      try {
        const update = await Updates.checkForUpdateAsync();
        if (update.isAvailable) {
          await Updates.fetchUpdateAsync();
          setIsUpdateAvailable(true);
          if (!alertShown) {
            showUpdateAlert();
            setAlertShown(true);
          }
        }
      } catch (error) {
        // console.error("Error checking for updates:", error);
      }
    };

    const interval = setInterval(() => {
      checkForUpdates();
    }, 60000);

    return () => {
      clearInterval(interval);
    };
  }, [alertShown]);

  const showUpdateAlert = () => {
    Alert.alert(
      "Updates are available",
      "Restart the app for the new update.",
      [
        { text: "Restart Now", onPress: handleUpdate },
        { text: "Cancel", style: "cancel" },
      ],
      { cancelable: true }
    );
  };

  const handleUpdate = async () => {
    await Updates.reloadAsync();
  };

  return null;
};

export default UpdateAlert;
