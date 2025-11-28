import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  cardContainer: {
    padding: moderateScale(16),
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    gap: verticalScale(16),
    width: scale(280),
  },
  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleAndIconContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: scale(8),
  },
  iconContainer: {
    padding: moderateScale(6),

    backgroundColor: "#635bff",
    borderRadius: 8,
  },
  headingText: {
    fontSize: moderateScale(18),
    fontWeight: "600",
  },
  viewAllText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#635bff",
  },
  notificationDataContainer: {
    height: verticalScale(160),
    paddingVertical: moderateScale(10),
  },
  notificationContainer: {
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(4),
    paddingVertical: verticalScale(4),
    backgroundColor: "#FFFFFF5C",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  notificationText: {
    fontSize: moderateScale(13),
    fontWeight: "400",
  },
  glowEffect: {
    position: "absolute",
    top: verticalScale(23),
    right: scale(23),
    height: verticalScale(120),
    width: scale(120),
    borderRadius: moderateScale(16),
    transform: [{ rotate: "40deg" }],
  },
  smallGlow: {
    position: "absolute",
    top: verticalScale(20),
    left: scale(20),
    height: verticalScale(40),
    width: scale(40),
    borderRadius: moderateScale(16), // 1rem
    transform: [{ rotate: "40deg" }],
  },
});
