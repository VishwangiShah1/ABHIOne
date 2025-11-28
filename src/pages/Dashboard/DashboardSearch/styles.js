import { Platform, StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    paddingBottom: verticalScale(-30),
  },
  searchContainer: {
    paddingHorizontal: scale(12),
    borderWidth: 1,
    borderColor: "#E6E6E6",
    borderRadius: moderateScale(20),
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
    gap: moderateScale(8),
    shadowColor: "#5680B3",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: moderateScale(5),
    elevation: 5,
  },
  searchIcon: {
    width: moderateScale(17.5),
    height: moderateScale(17.5),
  },
  searchHere: {
    flex: 1,
    fontSize: moderateScale(12),
    paddingLeft: 0,
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },
  // outerCardContainer: {
  //   backgroundColor: "#fff",
  //   borderRadius: moderateScale(16),
  //   marginTop: verticalScale(20),
  // },
});
