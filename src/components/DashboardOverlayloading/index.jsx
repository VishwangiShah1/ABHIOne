import React from "react";
import { ActivityIndicator, Dimensions, StyleSheet, View } from "react-native";
import { Portal } from "react-native-paper";

// const { height, width } = Dimensions.get("window");
const { height, width } = Dimensions.get("screen");

const OverlayLoading = ({ isVisible = false, message = "Loading..." }) => {
  if (!isVisible) return null;

  return (
    <>
      <View style={styles.overlay} />

      <Portal>
        <View style={styles.spinnerContainer}>
          <ActivityIndicator size="medium" color="#c7222a" />
        </View>
      </Portal>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    // backgroundColor: "rgba(255, 255, 255, 0.6)",
    borderRadius: 10,
    zIndex: 1,
  },
  spinnerContainer: {
    position: "absolute",
    top: height / 2 + 50,
    left: width / 2,
    transform: [{ translateX: -20 }, { translateY: -20 }],
    zIndex: 999,
    alignItems: "center",
  },
  text: {
    marginTop: 10,
    color: "#000000",
  },
});

export default OverlayLoading;
