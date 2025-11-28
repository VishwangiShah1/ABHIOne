import React, { useState } from "react";
import {
  // SafeAreaView,
  Alert,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { AgentCodeState } from "../../../apollo/GlobalState.js";
import GenericButton from "../../components/ButtonsUIs/GenericButton.jsx";
import HeaderWithouIcon from "../../components/Header/HeaderWithouIcon";
import GenericRadioBtn from "../../components/TextInputUIs/GenericRadioBtn.jsx";
import UploadDocument from "./UploadDocument";
import { fetchUploadDoc } from "./UploadReportAPI/api.js";
import { styles } from "./style";
import { gaEventClickName, gaEventName } from "../../utils/stringConstants.js";
import { gaCustomEvent } from "../../utils/commonFunctions.js";

export default function UploadReport() {
  const [selectedOption, setSelectedOption] = useState("performance");
  const [selectedDocument, setSelectedDocument] = useState(null);

  const handleRadioSelect = (option) => {
    setSelectedOption(option);
    setSelectedDocument(null);
  };
  function modifyFileName(fileName) {
    const fileExtension = fileName.split(".").pop();

    let baseName = fileName.replace(`.${fileExtension}`, "");

    baseName = baseName.replace(/[^a-zA-Z0-9]/g, "_");
    baseName = baseName.replace(/^_+|_+$/g, "");

    return `${baseName}.${fileExtension}`;
  }

  const handleSubmit = async () => {
    gaCustomEvent(gaEventName.UploadReportsSubmitClick, {
      button_type: gaEventClickName.Button,
      file_name: selectedDocument ? selectedDocument.name : "No file selected",
    });
    if (!selectedDocument) {
      Alert.alert("Error", "Please select a document before submitting.");
      return;
    }

    const encodedFileName = modifyFileName(selectedDocument.name);

    const formData = new FormData();
    formData.append("FormFile", {
      uri: selectedDocument.uri,
      name: encodedFileName,
      type: selectedDocument.mimeType,
    });

    formData.append("Performace", selectedOption === "performance");
    formData.append("DetailedView", selectedOption === "details");
    formData.append("AgentCode", AgentCodeState());
    formData.append("uploadrange", selectedDocument?.size);

    try {
      const response = await fetchUploadDoc(formData);
      if (response?.isSuccess) {
        // Alert.alert("Success", response?.data?.fileUploadMessage);
        Toast.show({
          type: "success",
          position: "bottom",
          text1: response?.data?.fileUploadMessage,
          visibilityTime: 2000,
          bottomOffset: 80,
        });
      } else {
        // Alert.alert("Error", response?.data?.fileUploadMessage);
        Toast.show({
          type: "error",
          position: "bottom",
          text1: response?.data?.fileUploadMessage,
          visibilityTime: 2000,
          bottomOffset: 80,
        });
      }

      console.log("Upload response:", response);
    } catch (error) {
      console.error("Upload error:", error);
    }
  };

  const CustomRadio = ({ label, selected, onPress }) => (
    <View style={{ flex: 1 }}>
      <GenericRadioBtn
        isChecked={selected}
        setChecked={onPress}
        item={label}
        type="type3"
        RenderInsideComponent={() => <Text style={styles.label}>{label}</Text>}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.SafeAreaView}>
      <HeaderWithouIcon
        style={styles.headerWrapper}
        title={"Upload Reports - Bulk Files"}
      />
      <View style={styles.mainContainer}>
        <View style={styles.radioBtnContainer}>
          <View style={styles.radioContainer}>
            <CustomRadio
              label="Performance"
              selected={selectedOption === "performance"}
              onPress={() => handleRadioSelect("performance")}
            />
            <CustomRadio
              label="Details View"
              selected={selectedOption === "details"}
              onPress={() => handleRadioSelect("details")}
            />
          </View>
        </View>

        <UploadDocument
          selectedDocument={selectedDocument}
          setSelectedDocument={setSelectedDocument}
          selectedOption={selectedOption}
        />

        <GenericButton
          title={"Submit"}
          mainContainerStyle={[
            styles.submitBtn,
            !selectedDocument && styles.disabledBtn,
          ]}
          onPress={handleSubmit}
        />
      </View>
    </SafeAreaView>
  );
}
