import React from "react";
import { StyleSheet, Platform } from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../res/scaling-utils";
import { mode } from "crypto-js";

export const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    // borderWidth: 1,
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(26),
    // borderRadius: moderateScale(15),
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

  title: {
    color: "#000",
    fontSize: moderateScale(20),
    fontWeight: "600",
    marginBottom: verticalScale(20),
    textAlign: "center",
  },
  message: {
    color: "#797979",
    fontSize: moderateScale(14),
    lineHeight: moderateScale(20),
    fontWeight: "400",
    marginBottom: verticalScale(20),
    textAlign: "center",
  },
  buttonText: {
    color: "white",
    fontSize: moderateScale(14),
    fontWeight: "bold",
  },
});
