import { StyleSheet } from "react-native";
import {
  spacingModerateScale,
  spacingScale,
  spacingVerticalScale,
} from "../../../res/ScaledSheet";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  loaderText: {
    marginTop: 10,
    fontSize: 16,
    color: "#C7222A",
  },
  safeAreaView: {
    flex: 1,
    paddingTop: spacingVerticalScale.space_14,
    marginHorizontal: spacingScale.m3,
  },
  subHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  subHeaderTextLeft: {
    fontWeight: "600",
    fontSize: spacingModerateScale.m4,
    lineHeight: spacingVerticalScale.m4,
  },
  comparePlansBtn: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 3,
    alignItems: "center",
  },
  subHeaderTextRight: {
    fontWeight: "600",
    fontSize: spacingModerateScale.m2,
    lineHeight: spacingVerticalScale.space_16dot8,
    color: "#C7222A",
    textAlign: "center",
  },
  cartBtnContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: moderateScale(12),
    borderWidth: scale(1),
    borderColor: "#ffffff",
    borderRadius: moderateScale(60),
    paddingVertical: verticalScale(16),
    // paddingHorizontal: scale(32),
    width: scale(156),
    // shadowColor: "#5680B3",
    shadowOffset: { width: scale(2), height: verticalScale(2) },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    // elevation: 2,
  },
  continueBtnContainer: {
    borderRadius: moderateScale(68),
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(42),
    width: scale(156),
    // shadowColor: "#5680B3",
    shadowOffset: { width: scale(2), height: verticalScale(2) },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    // elevation: 2,
  },
  btnText: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    lineHeight: verticalScale(17.6),
  },
});
