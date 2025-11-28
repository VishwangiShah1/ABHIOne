import { StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: verticalScale(10),
    backgroundColor: "#fff",
    borderRadius: 16,
    width: scale(163),
    // height: verticalScale(180),
    // borderWidth: 1,
  },
  titleIconContainer: {
    paddingHorizontal: scale(12),
    gap: scale(8),
    flexDirection: "row",
    alignItems: "center",
    height: verticalScale(42),
    // borderWidth: 1,
  },
  coversAndBtn: {
    gap: 8,
    // height: verticalScale(108),
    paddingHorizontal: scale(12),
    // borderWidth: 1,
  },
  title: {
    fontSize: scale(12),
    lineHeight: 14.4,
    fontWeight: "600",
    color: "#2E2E2E",
  },
  covers: {
    fontSize: 12,
    lineHeight: 13.2,
    fontWeight: "500",
    color: "#767D93",
  },
  rupees: {
    fontSize: 12,
    lineHeight: 13.2,
    fontWeight: "500",
    color: "#2E2E2E",
  },
  coversContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    // borderWidth: 1,
    height: verticalScale(16),
    width: scale(134),
    alignItems: "center",
  },
});
