import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Button } from "react-native-paper";
import CROSS_ICON from "../../../assets/AllQuotes/crossIcon.svg";
import { verticalScale } from "../../../res/scaling-utils.js";
import ContactCard from "../../Login/ContactCard";
import CommonBottomSheet from "../BottomSheetModal/BottomSheetModal.jsx";
import { styles } from "./style.js";
import {
  gaEventClickName,
  gaEventName,
  gaScreenViewConstant,
} from "../../../utils/stringConstants";
import { gaCustomEvent, gaScreenView } from "../../../utils/commonFunctions";

const SendOtpModal = (props) => {
  const navigation = useNavigation();

  const handleContactPress = (communicationType, communicationValue) => {
    // gaScreenView(gaScreenViewConstant.loginScreen);
    gaCustomEvent(gaEventName.SelectOtpOptionClick, {
      button_type: gaEventClickName.Button,
      channel: communicationType,
    });
    props.setOpenModal(false);
    props.setSelectedContact({
      communicationType: communicationType,
      communicationValue: communicationValue,
    });
  };

  const handleSkipOtp = () => {
    props.setOpenModal(false);
    setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: "BottomTabs" }],
      });
    }, 500);
  };

  return (
    <CommonBottomSheet props={props}>
      <View style={styles.modalView}>
        <View style={styles.headerSection}>
          <Text style={styles.modalHeader}>Select one for OTP</Text>
          <Pressable onPress={() => props.setOpenModal(false)}>
            <CROSS_ICON />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={{
            gap: verticalScale(16),
            paddingVertical: verticalScale(3),
          }}
        >
          {props?.contactInfo
            ?.filter(
              (item) =>
                item.communicationValue !== "" &&
                item.communicationValue !== null &&
                item.communicationValue !== undefined
            )
            .map((item, index) => (
              <ContactCard
                key={index}
                communicationType={item.communicationType}
                communicationValue={item.communicationValue}
                handlePress={handleContactPress}
              />
            ))}
        </ScrollView>
        {props?.skipOTP && (
          <Button
            mode="contained"
            buttonColor="#C7222A"
            onPress={handleSkipOtp}
            style={styles.skipButton}
            labelStyle={styles.skipButtonLabel}
            testID="skipOTPButton"
            accessibilityLabel="skipOTPButton"
            accessible={true}
          >
            Skip OTP
          </Button>
        )}
      </View>
    </CommonBottomSheet>
  );
};

export default SendOtpModal;
