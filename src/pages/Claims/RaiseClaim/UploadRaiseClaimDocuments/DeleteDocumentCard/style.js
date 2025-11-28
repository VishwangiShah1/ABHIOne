import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  deleteContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F7F7F7",
    borderRadius: moderateScale(24),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    columnGap: scale(10),
  },
  deleteButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapper: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(16),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: moderateScale(1),
    borderColor: "#F1F3F6",
  },
  textWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  fileSizeText: {
    fontSize: moderateScale(12),
    lineHeight: verticalScale(14.4),
    fontWeight: "600",
    color: "#4C4C4C",
  },
  headertext: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(16.8),
    fontWeight: "600",
    color: "#000000",
  },
  subHeadertext: {
    fontSize: moderateScale(12),
    lineHeight: verticalScale(14.4),
    fontWeight: "600",
    color: "#797979",
  },
});
