import { View, Text, TouchableOpacity, ToastAndroid } from "react-native";
import React from "react";
import CommonBottomSheet from "../BottomSheetModal/BottomSheetModal";
import { styles } from "./style";
import SUCCESS_TICK_ICON from "../../../assets/success_green_tick.svg";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";
import * as Clipboard from "expo-clipboard";
import Toast from "react-native-toast-message";

export default function SuccessModal(props) {
  const {
    headerText1,
    headerText2,
    buttonText,
    buttonAction,
    infoHeaderText,
    infoSubHeaderText,
  } = props;

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(infoSubHeaderText); // Copy text
    // Toast.show({
    //   type: "info",
    //   position: "bottom",
    //   text1: `Copied to Clipboard!`,
    //   visibilityTime: 3000,
    //   bottomOffset: 120,
    //   swipeable: false,
    // });
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.mainContainer}>
        <View style={styles.headerView}>
          <Text style={styles.headerText}>{headerText1}</Text>
          <Text style={styles.headerText}>{headerText2}</Text>
        </View>
        <View style={styles.iconView}>
          <View style={{ position: "absolute", top: 0 }}>
            <SUCCESS_TICK_ICON
              height={verticalScale(112)}
              width={moderateScale(112)}
            />
          </View>
        </View>
        <View style={styles.bottomView}>
          <View style={styles.infoContainer}>
            <Text style={styles.infoHeaderText}>{infoHeaderText}</Text>
            <TouchableOpacity onPress={copyToClipboard}>
              <Text style={styles.infoSubHeaderText}>{infoSubHeaderText}</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.buttonView} onPress={buttonAction}>
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </CommonBottomSheet>
  );
}
