import { StyleSheet } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from "../../res/scaling-utils";
import {
  spacingModerateVerticalScale,
  spacingScale,
} from "../../res/ScaledSheet";
import { Platform } from "react-native";
import { fontSize, fontWeight, lineHeight } from "../../res/theme/fonts";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    // marginBottom: verticalScale(10),
    paddingBottom: verticalScale(-30),
  },
  headerWrapper: {
    paddingBottom: verticalScale(16),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // borderWidth: 1,
  },
  raiseClaimButton: {
    // height: verticalScale(35),
    paddingLeft: scale(2),
    paddingRight: scale(4),
    paddingVertical: moderateVerticalScale(2),
    borderRadius: moderateScale(8),
    backgroundColor: "#C7222A",
    // borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonContent: {
    flexDirection: "row",
    paddingVertical: verticalScale(5),
    marginHorizontal: scale(5),
  },
  buttonText: {
    fontSize: moderateScale(13),
    lineHeight: verticalScale(16),
    fontWeight: "500",
    alignSelf: "center",
    color: "#FFF",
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
    // elevation: 4, // Add shadow for Android
    elevation: 4, // Add shadow for Android
    shadowColor: "#000", // Add shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  icon2: {
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: moderateScale(15),
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(10),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#ccc",
    elevation: 4, // Add shadow for Android
    shadowColor: "#000", // Add shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  iconWithBadge: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
  },
  filterText: {
    fontSize: scale(14),
    fontWeight: "400",
    lineHeight: scale(24),
    color: "#797979",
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
