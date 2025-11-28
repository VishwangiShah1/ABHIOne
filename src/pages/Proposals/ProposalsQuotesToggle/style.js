import { Platform, StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    paddingBottom: verticalScale(-30),
  },
  headerContainer: {
    paddingBottom: verticalScale(16),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  proposalbtn: {
    paddingLeft: scale(2),
    paddingRight: scale(4),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(8),
    backgroundColor: "#FFF", // Default background color for unselected button
    alignItems: "center",
    justifyContent: "center",
    // borderWidth: 1,
    // borderColor: "#C7222A", // Border color for all buttons
  },
  activeButton: {
    backgroundColor: "#C7222A", // Background color for selected button
  },
  NewRequestview: {
    flexDirection: "row",
    paddingVertical: verticalScale(5),
    marginHorizontal: scale(5),
  },
  newRequestText: {
    fontSize: moderateScale(13),
    lineHeight: verticalScale(16),
    fontWeight: "500",
    alignSelf: "center",
    color: "#000", // Default text color for unselected button
  },
  activeText: {
    color: "#FFF", // Text color for selected button
  },
});
