import { Platform, StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    paddingBottom: verticalScale(-30),
  },
  genericbtn: {
    paddingHorizontal: scale(16),
  },
  headerContainer: {
    paddingHorizontal: scale(12),
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    borderWidth: moderateScale(1),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(22),
    borderColor: "#F1F3F6",
  },

  searchInput: {
    paddingHorizontal: scale(12),
    // borderWidth: 1,
  },
});
