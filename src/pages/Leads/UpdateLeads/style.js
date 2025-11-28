import { Platform, StyleSheet } from "react-native";
import { spacingScale, spacingVerticalScale } from "../../../res/ScaledSheet";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? 0 : spacingVerticalScale.space_14,
    marginHorizontal: spacingScale.m3,
  },
  title: {
    lineHeight: 17.6,
    fontSize: 16,
    fontWeight: "500",
    marginTop: 24,
    marginBottom: 16,
  },
  errorText: {
    color: "#C7222A",
    fontSize: 12,
    marginTop: 4,
    paddingHorizontal: 16,
  },
  closeButton: {
    marginTop: 16,
    padding: 10,
    backgroundColor: "#C7222A",
    alignItems: "center",
  },
  closeButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
