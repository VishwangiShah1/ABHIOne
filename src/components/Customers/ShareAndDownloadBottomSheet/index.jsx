import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import DOWNLOAD_ICON from "../../../assets/AllQuotes/downloadIcon.svg";
import EMAIL_ICON from "../../../assets/AllQuotes/shareViaEmail.svg";
import SMS_ICON from "../../../assets/AllQuotes/Share_With_SMS.svg";
import WHATSAPP_ICON from "../../../assets/AllQuotes/Share_With_WHATSAPP.svg";
import { styles } from "./style";

export default function ShareAndDownloadBottomsheet({
  downloadPolicyKit,
  shareViaEmail,
  ...props
}) {
  const handleDownloadPolicyKit = () => {
    downloadPolicyKit();
    props.setOpenModal(false);
  };
  const handleShareViaEmail = () => {
    shareViaEmail();
    props.setOpenModal(false);
  };

  const options = [
    {
      name: "Download Policy Kit",
      icon: DOWNLOAD_ICON,
      width: 28,
      height: 28,
      onPress: handleDownloadPolicyKit,
    },
    // {
    //   name: "Share via Email",
    //   icon: SMS_ICON,
    //   width: 28,
    //   height: 28,
    //   onPress: handleShareViaEmail,
    // },
    // {
    //   name: "Share via Whatsapp",
    //   icon: WHATSAPP_ICON,
    //   width: 28,
    //   height: 28,
    //   onPress: handleSendWhatsappMessage,
    // },
    {
      name: "Share via Email",
      icon: EMAIL_ICON,
      width: 28,
      height: 28,
      onPress: handleShareViaEmail,
    },
  ];

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.outerContainer}>
        <Text style={styles.heading}>ACTIONS</Text>
        <View style={styles.checkboxContainer}>
          {options.map((option) => (
            <TouchableOpacity
              onPress={option?.onPress}
              style={[
                styles.conditionRow,
                {
                  backgroundColor: props.isEditableOpen ? "#fff" : "#F9FAFB",

                  gap: props.isEditableOpen ? 0 : 8,
                },
              ]}
              key={option.name}
            >
              {option?.icon && (
                <View style={styles.icon}>
                  <option.icon width={option?.width} height={option?.height} />
                </View>
              )}
              {!props.isEditableOpen && (
                <Text style={styles.conditionText}>{option.name}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </CommonBottomSheet>
  );
}
