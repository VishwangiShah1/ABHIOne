import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  BirthdayReminderCard: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(13),
    backgroundColor: "#FFF",
    borderRadius: moderateScale(16),
    gap: moderateScale(12),
  },
  nameText: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#4c4c4c",
  },
  sendStatusContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(12),
    justifyContent: "space-between",
    backgroundColor: "#F1F3F6",
    borderRadius: moderateScale(30),
  },
  shareWishesText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
    color: "#4c4c4c",
  },
  rightArrowContainer: {
    // width: moderateScale(12),
    // height: moderateScale(12),
    borderRadius: moderateScale(12),
    padding: moderateScale(4),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  bottomButton: {
    borderWidth: 1,
  },
});
