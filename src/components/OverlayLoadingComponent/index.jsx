import React from "react";
import { View, Text, StyleSheet, Modal, Dimensions } from "react-native";
import { verticalScale } from "../../res/scaling-utils";
import Loader from "../Loader";
import { Portal } from "react-native-paper";

const { width, height } = Dimensions.get("screen");
const OverlayLoadingComponent = ({ isVisible, errorMessage }) => {
  if (!isVisible) return null;
  return (
    <Portal>
      <View style={[styles.overlayContainer]}>
        <View style={styles.overlay}>
          <Loader loading={true} text={errorMessage} />
        </View>
      </View>
    </Portal>
  );
};

const styles = StyleSheet.create({
  overlayContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width,
    height,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: verticalScale(-31),
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    zIndex: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  overlayText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
});

export default OverlayLoadingComponent;
