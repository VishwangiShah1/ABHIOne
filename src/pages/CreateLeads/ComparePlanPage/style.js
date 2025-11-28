import { StyleSheet } from "react-native";
import {
  spacingModerateScale,
  spacingScale,
  spacingVerticalScale,
} from "../../../res/ScaledSheet";
import { scale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: spacingVerticalScale.space_14,
    marginHorizontal: spacingModerateScale.m3,
  },
  subHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: verticalScale(10),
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
  features: {
    gap: scale(20),
  },
  featuresdesc: {
    gap: 8,
  },
  featuresText: {
    fontSize: 18,
    fontWeight: "500",
  },
});
