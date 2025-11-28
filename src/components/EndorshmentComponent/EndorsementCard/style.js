import { StyleSheet } from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    paddingTop: verticalScale(10),
  },
  mainContainer: {
    backgroundColor: "#ffffff",
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(12),
    gap: verticalScale(24),
    borderRadius: 16,
  },
  titleAndIconContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  nameText: {
    fontSize: scale(16),
    lineHeight: verticalScale(22),
    fontWeight: "600",
    color: "#2E2E2E",
  },
  numberText: {
    marginTop: 5,
    fontSize: 14,
    color: "#666",
  },
  rowContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  icons: {
    marginHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
    width: scale(20),
    height: verticalScale(20),
    backgroundColor: "#fff7f5",
    borderRadius: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyImage: {
    marginBottom: verticalScale(20),
    height: verticalScale(250),
    width: scale(250),
  },
  emptyText: {
    fontSize: moderateScale(22),
    fontWeight: "500",
    color: "#000000",
    textAlign: "center",
    marginBottom: verticalScale(10),
  },
  subText: {
    fontSize: moderateScale(16),
    fontWeight: "400",
    color: "#797979",
    textAlign: "center",
  },
  detailContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  childContainer: {
    gap: verticalScale(14),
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
