import React from "react";
import { View, Text } from "react-native";
import CommonBottomSheet from "../BottomSheetModal/BottomSheetModal";
import { styles } from "./style";
import GenericButton from "../../ButtonsUIs/GenericButton";
import Success_Tick_Img from "../../../assets/success_green_tick.svg";
import { EndorsementConstants } from "../../../utils/stringConstants";
import { useNavigation } from "@react-navigation/native";

export default function CommonSuccessModal(props) {
  const {
    caseId,
    setOpenModal,
    showOTPModule,
    navigateToBack,
    RequestID,
    SelectedMobileNumber,
    SelectedEmailId,
  } = props;
  const navigation = useNavigation();

  const handleModalClose = async () => {
    setOpenModal(false);
    if (!showOTPModule) {
      navigation.goBack();
      if (navigateToBack) {
        navigation.goBack();
      }
    }
  };

  const combinedProps = {
    ...props,
    handleModalClose,
  };

  return (
    <CommonBottomSheet props={{ ...combinedProps }}>
      <View style={styles.container}>
        <View style={styles.modalContent}>
          <Text style={styles.CongratulationsTxt}>
            {showOTPModule
              ? EndorsementConstants.OTPVerifiedTXT
              : EndorsementConstants.Congrtulations_Endorsement_Txt}
          </Text>
        </View>
        <View style={styles.SuccessImgView}>
          <Success_Tick_Img style={styles.icon} />
        </View>
        <View style={styles.EndorsementNumberView}>
          <Text style={styles.EndorsementNumberTxt}>
            {showOTPModule
              ? `Your request to update member’s ${
                  SelectedMobileNumber
                    ? `${SelectedMobileNumber.slice(0, -4)}XXXX`
                    : ""
                } ${
                  SelectedEmailId
                    ? `${SelectedEmailId.slice(
                        0,
                        SelectedEmailId.indexOf("@")
                      )}XXXX@${SelectedEmailId.slice(
                        SelectedEmailId.indexOf("@") + 1
                      )}`
                    : ""
                } is raised with SR ID ${
                  RequestID ? `${RequestID.slice(0, -10)}XXXXXXXXXX` : ""
                }. Modified data will appear in sometime.`
              : `Endorsement Number: ${caseId}`}
          </Text>

          <GenericButton
            title="Okay"
            onPress={handleModalClose}
            mainContainerStyle={styles.modalButton}
          />
        </View>
      </View>
    </CommonBottomSheet>
  );
}
