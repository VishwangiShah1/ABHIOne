import { StyleSheet } from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  searchAndQuickFilterContainer: {
    // gap: scale(10),
    // borderWidth: 1,
  },
  outerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: scale(4),
  },
  mainContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: moderateScale(20),
    paddingVertical: verticalScale(2.3),
    paddingLeft: scale(8),
    borderWidth: moderateScale(1),
    borderColor: "#e6e6e6",
    gap: scale(4),
    elevation: 0.5,
  },
  inputField: {
    flex: 1,
    fontSize: moderateScale(10.2),
    color: "#000",
    // borderWidth: 1,
  },
  searchIcon: {
    width: scale(16),
    height: verticalScale(16),
  },
  filterButton: {
    alignItems: "center",
    flexDirection: "row",
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(10),
    gap: scale(2),
    borderWidth: moderateScale(1),
    borderColor: "#e6e6e6",
    borderRadius: moderateScale(20),
  },
  filterText: {
    fontSize: moderateScale(14),
    fontWeight: "400",
    lineHeight: verticalScale(24),
    color: "#797979",
    marginLeft: scale(4),
  },
  quickFilterContainer: {
    gap: scale(12),
  },
  quickfilterText: {
    fontSize: moderateScale(14),
    fontWeight: "400",
    lineHeight: verticalScale(24),
    color: "#797979",
  },
  errorText: {
    color: "#c7222a",
    fontSize: moderateScale(8),

    marginLeft: scale(10),
    marginTop: verticalScale(-2),
    // borderWidth: 1,
    height: verticalScale(10),
  },
  downloadButton: {
    // width: scale(33),
    // height: verticalScale(35),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: moderateScale(13),
    paddingVertical: verticalScale(7),
    paddingHorizontal: scale(7),
    borderWidth: moderateScale(1),
    borderColor: "#e6e6e6",
  },
});
