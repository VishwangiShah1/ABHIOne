import { StyleSheet } from "react-native";
import { spacing, spacingModerateScale } from "../../../../res/dimension";
import { fontSize, fontWeight, lineHeight } from "../../../../res/theme/fonts";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerContainer: {
    gap: verticalScale(32),
    paddingHorizontal: scale(16),
    borderTopRightRadius: scale(40),
    borderTopLeftRadius: scale(40),
    paddingBottom: verticalScale(32),
    paddingTop: verticalScale(16),
    // borderWidth: 1,
  },
  topContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  ActionText: {
    fontSize: scale(22),
    fontWeight: "600",
  },
  crossIcon: {
    height: verticalScale(22),
    width: scale(22),
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxContainer: {
    borderColor: "red",
  },
  leadStatusContainer: {
    marginVertical: verticalScale(8),
  },
  leadText: {
    fontSize: scale(15),
    fontWeight: "500",
  },
  titleText: {
    fontSize: scale(16),
    fontWeight: "500",
    marginBottom: verticalScale(10),
  },
  dateContainer: {
    flexDirection: "row",
    gap: scale(10),
    paddingTop: verticalScale(6),
  },
  calenderContainer: {
    flex: 1,
    borderWidth: moderateScale(0.4),
    borderRadius: moderateScale(20),
    borderColor: "#C1C3C6",
  },
  SubmitBtnMainContiner: {
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
  },
});
