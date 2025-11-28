import { Platform, StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    paddingBottom: verticalScale(-30),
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
    width: scale(20),
    height: verticalScale(20),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff7f5",
    borderRadius: 4,
  },

  titleText: {
    fontSize: scale(11),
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
    gap: 10,
    alignItems: "center",
  },
  policyInfo: {
    fontSize: scale(14),
    fontWeight: "600",
    lineHeight: verticalScale(22),
    color: "#C7222A",
  },

  policyDetailsContainer: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  statusBackground: {},
});
