import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import { styles } from "./style";
import CROSS_ICON from "../../../assets/AllQuotes/crossIcon.svg";
import { scale, verticalScale } from "../../../res/scaling-utils";
import GenericButton from "../../ButtonsUIs/GenericButton";

export default function FilterBottomSheet(props) {
  const {
    openModal,
    setOpenModal,
    children,
    handleApply,
    handleClear,
    handleClose,
  } = props;

  return (
    <CommonBottomSheet props={props}>
      <View style={styles.filterContainer}>
        <View style={styles.filterHeader}>
          <Text style={styles.headerText}>Filter</Text>
          <TouchableOpacity
            onPress={handleClose}
            style={{ justifyContent: "center" }}
          >
            <CROSS_ICON height={verticalScale(18)} width={scale(18)} />
          </TouchableOpacity>
        </View>
        {children}
        {/* <View style={styles.footerContainer}>
          <View style={{ flex: 1 }}>
            <GenericButton
              title={"Clear"}
              onPress={handleClear}
              mainContainerStyle={styles.buttonContainer}
              backgroundColor="#E6E6E6"
              textColor="#C7222A"
              paddingVertical={"none"}
            />
          </View>
          <View style={{ flex: 1 }}>
            <GenericButton
              title={"Apply"}
              mainContainerStyle={styles.buttonContainer}
              onPress={handleApply}
              paddingVertical={"none"}
            />
          </View>
        </View> */}
      </View>
    </CommonBottomSheet>
  );
}
