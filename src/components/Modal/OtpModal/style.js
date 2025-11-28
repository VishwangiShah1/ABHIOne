import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  modalView: {
    borderRadius: moderateScale(10),
    paddingHorizontal: scale(20),
    gap: verticalScale(32),
    paddingBottom: verticalScale(40),
  },
  skipButton: {
    borderRadius: moderateScale(16),
    flex: 1,
    textAlign: "center",
    justifyContent: "center",
  },
  skipButtonLabel: {
    fontWeight: "500",
    fontSize: moderateScale(16),
    flex: 1,
    color: "#fff",
  },
  headerSection: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalHeader: {
    fontSize: moderateScale(22),
    fontWeight: "600",
    lineHeight: verticalScale(28),
  },
});
