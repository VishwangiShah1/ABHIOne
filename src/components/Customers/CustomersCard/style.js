import { StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  cardContainer: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(14),
    gap: scale(12),
    borderRadius: scale(14),
    backgroundColor: "#fff",
  },
  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    fontSize: scale(16),
    lineHeight: verticalScale(22),
    fontWeight: "600",
    color: "#2E2E2E",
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
    gap: scale(16),
  },
  childContainer: {
    gap: scale(14),
  },
  descContainer: {
    gap: scale(6),
    width: "49%",
  },
  moreIconContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  iconWrapper: {
    flexDirection: "row",
    gap: scale(6),
    marginTop: verticalScale(-3),
  },
  tripleDotIcon: {
    width: scale(18),
    height: verticalScale(18),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#d9dfe9",
    borderRadius: 4,
  },
  titleTexts: {
    fontSize: scale(11),
    fontWeight: "400",
    lineHeight: verticalScale(16),
    color: "#4C4C4C",
  },
  subtitleTexts: {
    fontSize: scale(13),
    fontWeight: "600",
    lineHeight: verticalScale(16),
    color: "#4C4C4C",
    flexWrap: "wrap",
  },
  titleText: {
    fontSize: scale(10),
    fontWeight: "400",
    lineHeight: verticalScale(16),
    color: "#4C4C4C",
  },
  subtitleText: {
    fontSize: scale(11),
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
  mainPolicyContainer: {
    gap: verticalScale(5),
  },
  dropdownContainer: {
    width: "100%",
    flexDirection: "row",
    gap: 2,
    alignItems: "center",
  },
  policyInfo: {
    fontSize: scale(12),
    fontWeight: "600",
    lineHeight: verticalScale(22),
    color: "#C7222A",
  },
  policyButton: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    marginHorizontal: scale(5),
    backgroundColor: "#E6E6E6",
    borderRadius: scale(16),
  },
  policyButtonText: {
    fontSize: scale(12),
    fontWeight: "500",
    color: "#2E2E2E",
  },
  policyDetailsContainer: {
    padding: 12,
    backgroundColor: "#F2F6FE",
    borderRadius: 12,
  },
  statusBackground: {},
});
