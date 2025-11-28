import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerContainer: {
    borderRadius: moderateScale(12),
    gap: verticalScale(4),
  },
  innerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  iconContainer: {
    transform: [{ rotate: "10deg" }],
    marginBottom: verticalScale(30),
    alignSelf: "flex-start",
    position: "absolute",
    top: verticalScale(-15),
    right: scale(1),
  },
  nameAndPolicyContainer: {
    gap: scale(6),
  },
  headerText: {
    fontSize: scale(14),
    fontWeight: "500",
    color: "#9b4c44",
  },
  memberName: {
    fontSize: scale(18),
    fontWeight: "600",
    color: "#000",
    lineHeight: verticalScale(20),
  },
  policyNumber: {
    fontSize: scale(12),
    fontWeight: "500",
    color: "#797979",
    lineHeight: verticalScale(16),
  },
  productName: {
    fontSize: scale(14),
    fontWeight: "400",
    color: "#797979",
    lineHeight: verticalScale(19),
  },
  statusBadge: {
    backgroundColor: "#FFCCCB",
    borderRadius: scale(8),
    paddingVertical: verticalScale(3),
    paddingHorizontal: scale(11),
    gap: scale(8),
    alignSelf: "flex-start",
  },
  statusText: {
    fontSize: scale(13),
    fontWeight: "500",
    color: "#D34528",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingTop: verticalScale(10),
  },
  amountContainer: {
    width: "49%",
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(15),
    lineHeight: verticalScale(19),
    gap: verticalScale(8),
    borderRadius: scale(8),
    backgroundColor: "#fff",
  },
  titleText: {
    fontSize: scale(13),
    fontWeight: "300",
    color: "#4c4c4c",
  },
  amountText: {
    fontSize: scale(15),
    fontWeight: "600",
    color: "#000",
  },
  deficiencyContainer: {
    backgroundColor: "#FFF",
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(16),
    borderRadius: scale(16),
    borderLeftWidth: scale(4),
    borderLeftColor: "#c7222a",
    gap: verticalScale(8),
  },
  warningIconContainer: {
    flexDirection: "row",
    gap: scale(8),
    alignItems: "center",
  },
  warningText: {
    fontSize: scale(14),
    fontWeight: "600",
    color: "#000",
    lineHeight: verticalScale(19),
  },
  descriptionText: {
    fontSize: scale(14),
    fontWeight: "500",
    color: "#000",
  },
  uploadButton: {
    backgroundColor: "#c7222a",
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(32),
    borderRadius: scale(60),
    alignItems: "center",
  },
  uploadButtonText: {
    fontSize: scale(14),
    fontWeight: "600",
    color: "#fff",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: verticalScale(12),
  },
  footerText: {
    fontSize: scale(12),
    fontWeight: "600",
    color: "#007BFF",
  },
});
