import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    rowGap: verticalScale(16),
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(32),
    paddingTop: verticalScale(8),
    backgroundColor: "#fff",
  },
  headerText1: {
    // paddingBottom: verticalScale(8),
    fontWeight: "600",
    fontSize: moderateScale(16),
    lineHeight: verticalScale(22),
    color: "#2E2E2E",
    position: "static",
  },
  buttonView: {
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: verticalScale(36),
  },
  buttonText: {
    fontWeight: "600",
    fontSize: moderateScale(20),
    lineHeight: verticalScale(18),
    color: "#C7222A",
  },
  errorText: {
    color: "red",
    fontSize: moderateScale(11),
    marginTop: verticalScale(4),
    paddingHorizontal: scale(12),
  },
});
