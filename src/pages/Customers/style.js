import { Platform, StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    paddingBottom: verticalScale(-30),
  },
  headerWrapper: {
    paddingBottom: verticalScale(16),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconWithBadge: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
  },
  icon1: {
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: moderateScale(15),
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(12),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#ccc",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  badge: {
    position: "absolute",
    top: verticalScale(-16),
    right: scale(-16),
    backgroundColor: "#C7222A",
    borderRadius: moderateScale(10),
    width: moderateScale(18),
    height: moderateScale(18),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#fff",
  },
  badgeText: {
    color: "#FFF",
    fontSize: moderateScale(10),
    fontWeight: "bold",
  },
  filterSubHeaderText: {
    fontWeight: "600",
    fontSize: moderateScale(18),
    lineHeight: verticalScale(19.8),
  },
  dateContainer: {
    flexDirection: "row",
    gap: scale(10),
    paddingTop: verticalScale(6),
  },
  calenderContainer: {
    flex: 1,
    borderWidth: moderateScale(0.4),
    borderRadius: moderateScale(20),
    borderColor: "#C1C3C6",
  },
  errorContainer: {
    marginTop: verticalScale(-7),
  },
  errorText: {
    color: "red",
    fontSize: moderateScale(11),
    // marginTop: verticalScale(4),
    paddingHorizontal: scale(16),
  },
  footerContainer: {
    flexDirection: "row",
    gap: scale(12),
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(16),
    paddingHorizontal: scale(16),
  },
  buttonContainer: {
    borderRadius: moderateScale(8),
  },
});
