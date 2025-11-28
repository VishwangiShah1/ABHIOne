import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import React, { useState } from "react";
import { Platform, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import { getDownloadPolicyKit } from "../../../pages/Customers/CustomersAPI";
import GenericButton from "../../ButtonsUIs/GenericButton";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import GenericCheckBox from "../../TextInputUIs/GenericCheckBox";
import { styles } from "./style";

export default function ShareAndDownloadBottomsheet({ data, ...props }) {
  const [selectedItems, setSelectedItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectItem = (item) => {
    setSelectedItems((prevSelected) => {
      const isSelected = prevSelected.some(
        (i) => i.omniDocImageIndex === item.omniDocImageIndex
      );
      if (isSelected) {
        return prevSelected.filter(
          (i) => i.omniDocImageIndex !== item.omniDocImageIndex
        );
      } else {
        return [
          ...prevSelected,
          {
            omniDocImageIndex: item.omniDocImageIndex,
            fileName: item.fileName,
          },
        ];
      }
    });
  };
  const downloadPolicyKit = async (selectedItems) => {
    if (!selectedItems) {
      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Please select a document to download.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      return;
    }

    const downloadPolicyKitRequestBody = {
      agentCode: AgentCodeState(),
      referenceId: AgentCodeState(),
      eventName: "Download policy kit request from customers",
      proposalNumber: "",
      downloadRequest: selectedItems.map((item) => ({
        omniDocImageIndex: item.omniDocImageIndex,
        fileName: item.fileName,
      })),
      sourceSystemName: "",
      identifier: "",
    };

    try {
      setIsLoading(true);
      const response = await getDownloadPolicyKit(downloadPolicyKitRequestBody);

      if (response?.data?.downloadResponse?.length > 0) {
        const file = response.data.downloadResponse[0];

        if (file.byteArray && file.fileName) {
          const base64Data = file.byteArray;
          const filePath = `${FileSystem.documentDirectory}${file.fileName}`;

          await FileSystem.writeAsStringAsync(filePath, base64Data, {
            encoding: FileSystem.EncodingType.Base64,
          });

          Toast.show({
            position: "bottom",
            type: "success",
            text1: "Download Successful!",
            text2: "Check your files or share the document.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });

          if (Platform.OS === "android") {
            const permissions =
              await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

            if (permissions.granted) {
              const directoryUri = permissions.directoryUri;
              await FileSystem.StorageAccessFramework.createFileAsync(
                directoryUri,
                file.fileName,
                "application/pdf"
              )
                .then(async (fileUri) => {
                  await FileSystem.writeAsStringAsync(fileUri, base64Data, {
                    encoding: FileSystem.EncodingType.Base64,
                  });

                  console.log("File successfully saved to storage:", fileUri);

                  Toast.show({
                    type: "success",
                    position: "bottom",
                    text1: "File saved successfully!",
                    text2: `Saved at ${fileUri}`,
                    visibilityTime: 3000,
                    bottomOffset: 120,
                    swipeable: false,
                  });
                })
                .catch((error) => {
                  console.error("Error while saving file:", error);
                  throw new Error("Failed to save file to storage.");
                });
            } else {
              console.warn("Permission denied. Sharing file instead.");
              await Sharing.shareAsync(filePath);
            }
          } else {
            await Sharing.shareAsync(filePath);
          }
        } else {
          Toast.show({
            position: "bottom",
            type: "error",
            text1: "Invalid file data received.",
            visibilityTime: 3000,
            bottomOffset: 120,
            swipeable: false,
          });
        }
      } else {
        Toast.show({
          position: "bottom",
          type: "error",
          text1: "No file found to download.",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      }
    } catch (error) {
      console.error("Download Policy Kit Error:", error);

      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Error while downloading Policy Kit.",
        text2: "Please try again later.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    if (selectedItems.length === 0) {
      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Please Select any document to download.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      props.setOpenModal(false);
      return;
    }

    await downloadPolicyKit(selectedItems);
    if (!isLoading) {
      props.setOpenModal(false);
    }

    setSelectedItems([]);
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.container}>
        {data.map((item) => (
          <View key={item.omniDocImageIndex} style={styles.checkboxContainer}>
            <GenericCheckBox
              item={item}
              checked={selectedItems.some(
                (i) => i.omniDocImageIndex === item.omniDocImageIndex
              )}
              setChecked={() => handleSelectItem(item)}
              RenderInsideComponent={() => <Text>{item.fileName}</Text>}
              type={"type5"}
            />
          </View>
        ))}

        <GenericButton
          title={"Download"}
          onPress={handleDownload}
          isLoading={isLoading}
        />
      </View>
    </CommonBottomSheet>
  );
}
