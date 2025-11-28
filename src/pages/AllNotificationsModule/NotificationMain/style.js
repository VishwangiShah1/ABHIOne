import { Platform, StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
  },
  mainContainer: {
    flex: 1,
  },
  rightButton: {
    paddingVertical: verticalScale(12),
  },
  MarkAsReadAllText: {
    lineHeight: 16,
    fontWeight: "500",
    fontSize: 14,
    alignSelf: "center",
    color: "#C7222A",
  },
  ViewAllBtnContainer: {
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(20),
  },
  viewBtnText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    lineHeight: verticalScale(24),
  },
  disabledButton: {
    opacity: 1.0,
  },
  disabledText: {
    color: "darkgrey",
  },
  noDataContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 50,
  },
});

export default styles;
