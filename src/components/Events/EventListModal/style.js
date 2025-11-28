import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    // flex: 1,
    rowGap: verticalScale(16),
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(32),
    paddingTop: verticalScale(8),
    backgroundColor: "#fff",
    minHeight: verticalScale(170),
  },
  cardContainer: {
    borderRadius: moderateScale(8),
    gap: moderateScale(8),
    padding: moderateScale(8),
    backgroundColor: "#FFF4D9",
  },
  title: {
    fontWeight: "600",
    fontSize: moderateScale(14),
    color: "#2E2E2E",
  },
  text1: {
    fontWeight: "600",
    fontSize: moderateScale(12),
    color: "#2E2E2E",
  },
  text2: {
    fontWeight: "400",
    fontSize: moderateScale(12),
    color: "#2E2E2E",
  },
});
