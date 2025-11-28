import React from "react";
import { StyleSheet, Platform } from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    // borderWidth: 1,
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(26),
    // borderRadius: moderateScale(15),
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop: verticalScale(10),
    columnGap: scale(10),
  },
  button: {
    borderRadius: moderateScale(12),
    flex: 1,
    textAlign: "center",
    justifyContent: "center",
  },
  buttonLabel: {
    fontWeight: "500",
    fontSize: moderateScale(16),
    flex: 1,
  },
  modalContent: {
    // width: "90%",
    // backgroundColor: "white",
    // padding: 20,
    // borderRadius: 15,
    // alignItems: "center",
  },
  title: {
    color: "#000",
    fontSize: moderateScale(20),
    fontWeight: "600",
    marginBottom: verticalScale(20),
  },
  message: {
    color: "#C7222A",
    fontSize: moderateScale(14),
    lineHeight: moderateScale(20),
    fontWeight: "600",
    marginBottom: verticalScale(20),
  },
  buttonText: {
    color: "white",
    fontSize: moderateScale(14),
    fontWeight: "bold",
  },
});
