import { StyleSheet } from "react-native";
import {
  fontSize,
  letterSpacing,
  lineHeight,
} from "../../../../res/theme/fonts";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: { paddingHorizontal: scale(16) },
  headerText: {
    color: "#202428",
    fontWeight: "600",
    fontSize: fontSize.font14,
    lineHeight: lineHeight.lineHeight16dot8,
    letterSpacing: letterSpacing.onedot5,
    textTransform: "uppercase",
    alignSelf: "center",
    paddingVertical: verticalScale(18),
    
  },
  checkboxContentContainer: {
    flexDirection: "row",
    gap: moderateScale(14),
    alignItems: "center",
    
  },
  policyIcon: {
    width: scale(18),
    height: verticalScale(20),
  },
  mainTitle: {
    color: "#2e2e2e",
    fontWeight: "600",
    fontSize: fontSize.font14,
    lineHeight: lineHeight.lineHeight16dot8,
  },
  compareButton: {
    marginTop: scale(24),
    marginBottom: scale(16),
    paddingHorizontal: scale(16),
  },
  compareButtonText: {
    fontSize: fontSize.font16,
    fontWeight: "600",
    lineHeight: lineHeight.lineHeight19dot2,
  },
});
