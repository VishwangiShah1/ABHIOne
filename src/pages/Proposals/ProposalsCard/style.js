import { StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../res/scaling-utils";
// import { scale, verticalScale } from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  cardContainer: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(14),
    gap: scale(24),
    borderRadius: scale(14),
    // borderWidth: 1,
    backgroundColor: "#fff",
    // elevation: 0.5,
  },
  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // borderWidth: 1,
  },
  productText: {
    fontSize: 13,
    fontWeight: "300",
    color: "#4c4c4c",
    // lineHeight: 16,
  },
  heading: {
    fontSize: scale(16),
    lineHeight: verticalScale(22),
    fontWeight: "600",
    color: "#2E2E2E",
    // borderWidth: 1,
  },
  iconContainer: {
    flexDirection: "row",
    gap: scale(8),
  },
  iconBacground: {
    width: scale(20),
    height: verticalScale(20),

    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff7f5",
    borderRadius: 4,
  },
  detailContainer: {
    flexDirection: "row",

    alignItems: "center",
  },
  childContainer: {
    gap: scale(14),
  },
  descContainer: {
    gap: scale(6),
    width: "49%",
    // borderWidth: 2,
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
