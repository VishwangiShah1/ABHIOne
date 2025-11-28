import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    // paddingVertical: verticalScale(10),
  },
  filterList: {
    gap: scale(8),
  },
  filterButton: {
    backgroundColor: "#e5e5e5",
    borderRadius: moderateScale(16),
    paddingTop: verticalScale(9),
    paddingBottom: verticalScale(8),
    paddingHorizontal: scale(15),
    borderWidth: moderateScale(1),
    borderColor: "transparent",
  },
  selectedFilterButton: {
    backgroundColor: "#ffe5e5",
    borderColor: "#C7222A",
  },
  filterText: {
    fontSize: moderateScale(12),
    lineHeight: verticalScale(12),
    fontWeight: "500",
    color: "#2E2E2E",
  },
  selectedFilterText: {
    fontSize: moderateScale(12),
    lineHeight: verticalScale(12),
    fontWeight: "500",
    color: "#9B4C44",
  },
});
