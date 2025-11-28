import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  insuredDetailContainer: {
    gap: verticalScale(16),
  },
  outerContainer: {
    paddingHorizontal: scale(10),
  },
  detailContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: moderateScale(8),
    padding: scale(10),
    borderColor: "#e7dede",
    backgroundColor: "#F7F7F7",
  },
  childContainer: {
    gap: scale(14),
  },
  descContainer: {
    gap: scale(6),
    width: "49%",
  },
  titleText: {
    fontSize: scale(11),
    fontWeight: "400",
    lineHeight: verticalScale(16),
    color: "#4C4C4C",
  },
  subtitleText: {
    fontSize: scale(13),
    fontWeight: "600",
    lineHeight: verticalScale(16),
    color: "#4C4C4C",
    flexWrap: "wrap",
  },
  createDate: {
    fontSize: scale(10),
    fontWeight: "400",
    lineHeight: verticalScale(14),
    color: "#4C4C4C",
  },

  child1: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
});
