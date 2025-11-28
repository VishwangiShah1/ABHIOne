import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    paddingTop: verticalScale(8),
  },
  headerView: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  headerText: {
    fontWeight: "600",
    fontSize: moderateScale(20),
    lineHeight: verticalScale(28),
    color: "#ffffff",
  },
  iconView: {
    justifyContent: "center",
    alignItems: "center",
    height: verticalScale(56),
    zIndex: 99,
  },
  bottomView: {
    backgroundColor: "#ffffff",
    // height: verticalScale(207),
    paddingTop: verticalScale(56),
  },
  infoContainer: {
    justifyContent: "center",
    alignItems: "center",
    rowGap: verticalScale(4),
    backgroundColor: "#ABF1C9",
    borderWidth: 2,
    borderColor: "#F1F3F6",
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(8),
    marginHorizontal: scale(38),
    marginBottom: verticalScale(32),
  },
  infoHeaderText: {
    fontWeight: "400",
    fontSize: moderateScale(15),
    lineHeight: verticalScale(19),
    color: "#797979",
  },
  infoSubHeaderText: {
    fontWeight: "700",
    fontSize: moderateScale(22),
    lineHeight: verticalScale(24.2),
    color: "#2E2E2E",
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
});
