import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    padding: moderateScale(16),
    gap: verticalScale(10),
    marginTop: verticalScale(-15),
    minHeight: verticalScale(450),
  },

  searchInput: {
    paddingHorizontal: scale(12),
    // borderWidth: 1,
  },
  teamListContainer: {
    // borderWidth: 1,
    // maxHeight: 500,
  },
  itemContainer: {
    paddingVertical: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    // borderWidth: 1,
  },
  itemText: {
    fontSize: moderateScale(14),
    fontWeight: "400",
  },
  noResultText: {
    textAlign: "center",
    color: "#999",
    marginTop: verticalScale(12),
  },
});
