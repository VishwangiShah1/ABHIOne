import { Platform, StyleSheet } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from "../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
  },
  mainContainer: {
    paddingVertical:
      Platform.OS === "ios" ? verticalScale(0) : verticalScale(32),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  subheading: {
    fontWeight: "400",
    fontSize: scale(14),
    lineHeight: 16.8,
    color: "#797979",
    flexWrap: "wrap",
    paddingBottom: verticalScale(10),
  },
  compareBtnView: {
    flexDirection: "row",
    backgroundColor: "#FFE7E5",
    paddingHorizontal: scale(8),
    paddingVertical: moderateVerticalScale(5),
    borderRadius: moderateScale(8),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: moderateScale(0.4),
    borderColor: "#F7F7F7",
    shadowColor: "#5680B3",
    shadowOffset: { width: scale(2), height: verticalScale(2) },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },
  compareText: {
    color: "#fff",
    fontSize: scale(12),
    // lineHeight: 24,
    fontWeight: "500",
  },
  incText: {
    fontSize: moderateScale(12),
    lineHeight: verticalScale(16),
    color: "#C7222A",
    fontWeight: "500",
    alignSelf: "center",
  },
  searchContainer: {
    flexDirection: "row",
    paddingVertical: scale(10),
    backgroundColor: "#f0f0f0",
    height: moderateScale(60),
    marginTop: moderateScale(-6),
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: moderateScale(24),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(10),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#ccc",
    elevation: 4, // Add shadow for Android
    shadowColor: "#000", // Add shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
});
