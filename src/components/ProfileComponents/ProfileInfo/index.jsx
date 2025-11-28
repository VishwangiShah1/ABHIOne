import { MaterialIcons } from "@expo/vector-icons";
import Constants from "expo-constants";
import React, { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import CHANGEPASSWORD_ICON from "../../../assets/Your_Profile/icon_changePassword.svg";
import VERSION_ICON from "../../../assets/Your_Profile/shield_icon.svg";
import { resetPassword } from "../../../pages/Login/api";
import ResetPasswordModal from "../../Modal/RestModal";
import DropdownComponent from "../../TextInputUIs/Dropdown";
import { updateAgentLanguagePreference } from "../ProfileApiModule/profileApiService";
import QRCodeComponent from "../QRCode";
import styles from "./style";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";
import { gaCustomEvent } from "../../../utils/commonFunctions";

export default function ProfileInfo({ agentData }) {
  const [selectedOption, setSelectedOption] = useState("English");
  const [showResetWebView, setShowResetWebView] = useState(false);
  const [resetPasswordRedirectUrl, setResetPasswordRedirectUrl] = useState("");
  const appVersion = Constants.expoConfig.version;
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const day = date.getUTCDate();
    const month = date.getUTCMonth() + 1;
    const year = date.getUTCFullYear();
    return `${day}/${month}/${year}`;
  };

  // Icon mapping file
  const getIcons = (key) => {
    switch (key) {
      case "agentType":
      case "agentCategory":
      case "irdaLicenseNumber":
      case "channel":
      case "designation":
      case "preferredLanguage":
        return require("../../../assets/Your_Profile/icon_agent_code.png");

      case "firstName":
      case "middleName":
      case "lastName":
      case "smName":
      case "spName":
        return require("../../../assets/Your_Profile/name.png");

      case "gender":
        return require("../../../assets/Your_Profile/gender.png");

      case "dateOfBirth":
        return require("../../../assets/Your_Profile/dob.png");

      case "mobileNumber":
      case "spMobile":
      case "smMobile":
        return require("../../../assets/Your_Profile/phone.png");

      case "emailId":
      case "alternateEmailId":
      case "smEmail":
      case "spEmail":
        return require("../../../assets/Your_Profile/email.png");

      case "agentCode":
      case "branchOfficeCode":
      case "branchOfficeName":
      case "smCode":
      case "spCode":
      case "parentCode":
        return require("../../../assets/Your_Profile/icon_branch_office.png");

      case "subChannel":
        return require("../../../assets/Your_Profile/icon_sub_channel.png");

      case "parentName":
        return require("../../../assets/Your_Profile/icon_parent_name.png");
      default:
        return require("../../../assets/Your_Profile/icon_agent_code.png");
    }
  };

  // Row Component
  const Row = ({ iconName, label, value }) => {
    // const iconSource = iconMapping[iconName];
    const iconSource = getIcons(iconName);
    return (
      <View style={styles.rowContainer}>
        <View style={styles.iconContainer}>
          <Image source={iconSource} style={{ width: 25, height: 25 }} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      </View>
    );
  };

  // Component for rendering a section
  const Section = ({ data }) => (
    <View style={styles.sectionContainer}>
      {data.map((item, index) => (
        <Row
          key={index}
          iconName={item.iconName}
          label={item.label}
          value={item.value}
        />
      ))}
    </View>
  );

  const profileData = Object.entries(agentData || {})
    .filter(([key]) => key !== "profileLink" && key !== "profileQRCode")
    .map(([key, value]) => {
      let label = key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase());

      let newValue =
        key === "dateOfBirth"
          ? formatDate(value)
          : value === false
          ? "false"
          : value;

      if (
        label === "Irda License Number" ||
        label === "Sp Certificate Status"
      ) {
        label = label.replace("Sp", "SP").replace("Irda", "IRDA");
      }

      if (label === "Irda License Expiry Date") {
        label = "SP Expiry Date";
      }

      if (label === "SP Expiry Date" && newValue) {
        if (newValue === "0001-01-01T00:00:00") {
          newValue = "";
        } else {
          newValue = formatDate(newValue, "dd-MM-yyyy");
        }
      }

      return {
        iconName: key,
        label,
        value: newValue,
      };
    });

  const options = [
    { name: "English", value: "English" },
    { name: "हिन्दी", value: "Hindi" },
    { name: "తెలుగు", value: "Telugu" },
  ];
  const handleDropdownChange = (value) => {
    gaCustomEvent(gaEventName.ProfileInfoChangeLanguageSelect, {
      button_type: gaEventClickName.Select,
      selected_option: value,
    });
    setSelectedOption(value);
  };

  const handleSavePress = async () => {
    try {
      const payload = {
        LanguagePreference: selectedOption,
      };

      const response = await updateAgentLanguagePreference(payload);

      if (response) {
        // console.log("Language preference updated successfully:", response);
        Toast.show({
          position: "bottom",
          type: "success",
          text1: " success",
          text2: "Check your files or share the document.",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      } else {
        // console.error("Failed to update language preference.");
        Toast.show({
          position: "bottom",
          type: "Failed",
          text1: "Failed",
          text2: "Check your files or share the document.",
          visibilityTime: 3000,
          bottomOffset: 120,
          swipeable: false,
        });
      }
    } catch (error) {
      console.error("Error updating language preference:", error);
    }
  };
  const handleResetPassword = async () => {
    try {
      const redirect_url = await resetPassword(AgentCodeState());

      if (redirect_url) {
        setResetPasswordRedirectUrl(redirect_url);
        setShowResetWebView(true);
      } else {
        throw new Error("Redirect URL is missing.");
      }
    } catch (error) {
      console.error("Unable to open rest webView", error);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.PicAndLangContainer}>
          <View style={styles.profilePicContainer}>
            {/* <Image source={profile} style={{ width: 100, height: 100 }} /> */}
            <MaterialIcons name="person" size={70} color={"#888"} />
          </View>
          <TouchableOpacity
            style={styles.resetContainer}
            onPress={handleResetPassword}
          >
            <View style={styles.resetButton}>
              <CHANGEPASSWORD_ICON height={16} width={16} />
            </View>
            <Text style={styles.resetText}>Change/Reset Password</Text>
          </TouchableOpacity>
          <ResetPasswordModal
            showResetWebView={showResetWebView}
            setShowResetWebView={setShowResetWebView}
            resetPasswordRedirectUrl={resetPasswordRedirectUrl}
          />
          <View>
            <Text style={styles.languageText}>
              Preferred Language: {selectedOption}{" "}
            </Text>
          </View>
          <View style={styles.dropdownAndSaveContainer}>
            <View style={styles.dropdownContainer}>
              <DropdownComponent
                options={options}
                selectedValue={selectedOption}
                onValueChange={handleDropdownChange}
                scrollOffset={0}
                profileInfo={true}
              />
            </View>
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSavePress}
            >
              <Text style={styles.savebtnText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
        {agentData?.profileLink ? (
          <QRCodeComponent
            profileQRCode={agentData?.profileQRCode}
            profileLink={agentData?.profileLink}
          />
        ) : null}

        <Section data={profileData} />
        <View style={styles.versionSection}>
          <VERSION_ICON />
          <Text style={styles.versionText}>Version {appVersion}</Text>
        </View>
      </ScrollView>
    </View>
  );
}
