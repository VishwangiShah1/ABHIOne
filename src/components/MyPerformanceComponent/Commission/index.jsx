import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert, Platform } from "react-native";
import DropdownComponent from "../../TextInputUIs/Dropdown";
import { styles } from "./style";
import {
  fetchCommissionStatement,
  DocumentDownload,
} from "../../../pages/MyPerformance/MyPerformanceAPI";
import Loader from "../../Loader";
import * as FileSystem from "expo-file-system";
import { shareAsync } from "expo-sharing";
import Toast from "react-native-toast-message";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";
import { gaCustomEvent } from "../../../utils/commonFunctions";

export default function Commission() {
  // Dropdown options
  const dropdownOptions = {
    years: [
      {
        name: `${new Date().getFullYear() - 1}`,
        value: new Date().getFullYear() - 1,
      },
      { name: `${new Date().getFullYear()}`, value: new Date().getFullYear() },
    ],
    months: [
      { name: "January", value: "January" },
      { name: "February", value: "February" },
      { name: "March", value: "March" },
      { name: "April", value: "April" },
      { name: "May", value: "May" },
      { name: "June", value: "June" },
      { name: "July", value: "July" },
      { name: "August", value: "August" },
      { name: "September", value: "September" },
      { name: "October", value: "October" },
      { name: "November", value: "November" },
      { name: "December", value: "December" },
    ],
    cycles: [
      { name: "Cycle: 1st (1st to 15th of the month)", value: "MID" },
      { name: "Cycle: 2nd (16th to End of the month)", value: "END" },
    ],
  };

  const [dropdownSelections, setDropdownSelections] = useState({
    year: null,
    month: null,
    cycle: null,
  });

  const [loading, setLoading] = useState(false);
  const [loadMssg, setLoadMssg] = useState("Loading...");
  const handleDropdownChange = (key, value) => {
    setDropdownSelections((prev) => ({ ...prev, [key]: value }));
  };

  const renderDropdown = (label, options, key) => (
    <DropdownComponent
      label={label}
      options={options}
      selectedValue={dropdownSelections[key]}
      onValueChange={(value) => handleDropdownChange(key, value)}
      scrollOffset={0}
    />
  );

  const handleDocumentSearch = async () => {
    const { year, month, cycle } = dropdownSelections;

    if (!year || !month || !cycle) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Please select Year, Month, and Cycle.",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
      return;
    }
    gaCustomEvent(gaEventName.MyPerformanceTrackCommission, {
      button_type: gaEventClickName.Button,
      year: year,
      month: month,
      cycle: cycle,
    });

    setLoading(true);
    setLoadMssg("Loading...");

    try {
      const yearAsString = year.toString();
      const searchResponse = await fetchCommissionStatement(
        yearAsString,
        month,
        cycle
      );

      if (searchResponse[0]?.description) {
        await handleDocumentDownload(searchResponse);
      } else {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "There are no commission statements to download.",
          visibilityTime: 2000,
          bottomOffset: 80,
          swipeable: false,
        });
      }
    } catch (error) {
      console.error("Error during document search:", error);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "An error occurred during the document search.",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
    } finally {
      setLoading(false);
    }
  };

  // const downloadPDF = async (pdfURL) => {
  //   try {
  //     const downloadPath =
  //       FileSystem.documentDirectory + pdfURL.split("/").pop();
  //     const downloadResumable = FileSystem.createDownloadResumable(
  //       pdfURL,
  //       downloadPath
  //     );
  //     console.log("filep ath", downloadPath);
  //     const { uri } = await downloadResumable.downloadAsync();
  //     Alert.alert("Download Complete", `File saved at: ${uri}`);
  //   } catch (error) {
  //     console.error("Download Error:", error);
  //     Alert.alert("Download Error", "Failed to download the file.");
  //   }
  // };

  const handleDocumentDownload = async (documents) => {
    if (!documents || documents.length === 0) {
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "No Commission Statement available to download.",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
      return;
    }

    try {
      const downloadResponse = await DocumentDownload(documents);

      const fileName =
        downloadResponse?.downloadResponse[0]?.fileName || "document.pdf";
      const byteArray = downloadResponse?.downloadResponse[0]?.byteArray;

      if (byteArray) {
        const fileUri = `${FileSystem.documentDirectory}${fileName}`;

        await FileSystem.writeAsStringAsync(fileUri, byteArray, {
          encoding: FileSystem.EncodingType.Base64,
        });
        setLoading(false);

        console.log("File written to:", fileUri);

        if (Platform.OS === "android") {
          const permissions =
            await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

          if (permissions.granted) {
            const directoryUri = permissions.directoryUri;
            await FileSystem.StorageAccessFramework.createFileAsync(
              directoryUri,
              fileName,
              "application/pdf"
            )
              .then(async (uri) => {
                await FileSystem.writeAsStringAsync(uri, byteArray, {
                  encoding: FileSystem.EncodingType.Base64,
                });

                console.log("File saved to storage:", uri);

                Toast.show({
                  type: "success",
                  position: "bottom",
                  text1: "File downloaded successfully.",
                  visibilityTime: 2000,
                  bottomOffset: 80,
                  swipeable: false,
                });
              })
              .catch((error) => {
                console.error("Error while saving file:", error);
                throw new Error("Failed to save file to storage.");
              });
          } else {
            console.warn("Permission denied. Sharing file instead.");

            await shareAsync(fileUri);
          }
        } else {
          await shareAsync(fileUri);
        }
      } else {
        setLoading(false);
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "Failed to retrieve the file data.",
          visibilityTime: 2000,
          bottomOffset: 80,
          swipeable: false,
        });
      }
    } catch (error) {
      setLoading(false);
      console.error("Error during document download:", error);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "An error occurred while downloading the document.",
        visibilityTime: 2000,
        bottomOffset: 80,
        swipeable: false,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <View style={{ gap: 16 }}>
          <Text style={styles.title}>My Statement</Text>
          {renderDropdown("Year", dropdownOptions.years, "year")}
          {renderDropdown("Month", dropdownOptions.months, "month")}
          {renderDropdown("Cycle", dropdownOptions.cycles, "cycle")}
        </View>
        <TouchableOpacity style={styles.btn} onPress={handleDocumentSearch}>
          <Text style={styles.btnText}>Download Statement</Text>
        </TouchableOpacity>
      </View>
      {loading && (
        <View style={styles.loaderContainer}>
          <Loader loading={loading} text={loadMssg} />
        </View>
      )}
    </View>
  );
}
