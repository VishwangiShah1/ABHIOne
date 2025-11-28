import React from "react";
import { StyleSheet,Platform } from "react-native";
import { scale, verticalScale, moderateScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
    modalContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(0,0,0,0.5)",
    },
    titleBackground: {
      flexDirection: "row", // Horizontal alignment
      alignItems: "center", // Align items vertically
      padding: 10,
      borderTopStartRadius: 15,
      borderTopEndRadius: 15,
      backgroundColor: "#FFF4D9",
    },
    modalContent: {
      width: "90%",
      backgroundColor: "white",
      borderRadius: 15,
    },
    title: {
      color:"#000",
      fontSize: 14,
      alignItems: "flex-start",
      alignContent: "center",
      fontWeight: "bold",
      marginLeft: 5,
    },
    rightButton: {
      with:15,
      height: 15,
      alignContent: "flex-end",
    },
    message: {
      fontSize: 13,
      margin: 15,
    },
    buttonText: {
      color: "white",
      fontSize: 16,
      fontWeight: "bold",
    },
  });