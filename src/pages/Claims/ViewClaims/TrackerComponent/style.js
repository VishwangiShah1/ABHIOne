import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";
export const styles = StyleSheet.create({
  detailContainer: {
    marginVertical: 8,
    padding: 12,
    borderRadius: moderateScale(12),
    backgroundColor: "#fff",
  },
  childContainer: {
    gap: 16,
  },
  child1: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  descContainer: {
    gap: 6,
    width: "49%",
  },
  titleText: {
    fontSize: scale(11),
    fontWeight: "600",
    lineHeight: verticalScale(16),
    color: "#767d93",
  },
  subtitleText: {
    fontSize: scale(13),
    fontWeight: "400",
    lineHeight: verticalScale(16),
    color: "#4C4C4C",
    flexWrap: "wrap",
  },
  historybtnWrapper: {
    flexDirection: "row",
    gap: scale(5),
  },
  claimHistoryText: {
    fontSize: moderateScale(14),
    color: "#c7222a",
    fontWeight: "600",
  },
});
