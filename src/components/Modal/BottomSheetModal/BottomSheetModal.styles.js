import { StyleSheet } from "react-native";
import { borderRadius } from "../../../res/dimension";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import colors from "../../../res/theme/colors";
import { fontSize, lineHeight } from "../../../res/theme/fonts";

export const styles = StyleSheet.create({
  mainContainer: {
    minHeight: 50,
    // gap: 24,
    // padding: 24,
    // backgroundColor: "#F5F5F5",
  },
  sheetContainer: {
    // backgroundColor: "#F5F5F5FA"
    overflow: "visible",
  },
  background: {
    backgroundColor: "#F5F5F5",
    borderTopLeftRadius: moderateScale(16),
    borderTopRightRadius: moderateScale(16),
    borderWidth: 2,
    borderColor: colors.primaryColors.white,
    height: "100%",
    position: "absolute",
    left: 0,
    right: 0,
  },
  background2: {
    borderTopLeftRadius: borderRadius.borderRadius40,
    borderTopRightRadius: borderRadius.borderRadius40,
    height: "100%",
    position: "absolute",
    left: 0,
    right: 0,
  },
  absolute: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  goBackButton: {
    position: "absolute",
    left: "38%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    // transform: [{ translateX: -50 }],
    backgroundColor: "#fff",
    paddingVertical: scale(12),
    paddingLeft: scale(16),
    paddingRight: scale(20),
    borderRadius: borderRadius.borderRadius50,
    // zIndex: 999,
    gap: 4,
  },
  goBackButtonText: {
    color: "#C7222A",
    fontSize: fontSize.font14,
    fontWeight: "500",
    lineHeight: lineHeight.lineHeight16dot8,
  },
  goBackIconContainer: {
    height: scale(16),
    width: scale(16),
    paddingVertical: scale(4),
  },
  closeButton: {
    position: "absolute",
    top: verticalScale(15),
    right: scale(15),
    zIndex: 10,
    width: moderateScale(22),
    height: moderateScale(22),
    alignItems: "center",
    justifyContent: "center",
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
