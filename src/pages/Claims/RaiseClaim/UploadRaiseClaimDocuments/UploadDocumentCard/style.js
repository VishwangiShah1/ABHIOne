import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  headertext: {
    fontSize: moderateScale(12),
    lineHeight: verticalScale(13.2),
    fontWeight: "500",
    color: "#797979",
  },
  uploadContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: moderateScale(1.5),
    borderStyle: "dashed",
    borderColor: "#D5D7DE",
    borderRadius: moderateScale(14),
    padding: moderateScale(16),
    backgroundColor: "#F1F3F6",
  },
  uploadContent: {
    flex: 1,
    marginRight: scale(16),
    rowGap: verticalScale(8),
  },
  uploadTitle: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(16.8),
    fontWeight: "600",
    color: "#000000",
  },
  uploadSubtitle: {
    fontSize: moderateScale(10),
    lineHeight: verticalScale(12),
    color: "#767D93",
    fontWeight: "600",
  },
  uploadButtonWrapper: {
    alignItems: "center",
    justifyContent: "center",
    rowGap: verticalScale(4),
  },
  uploadButton: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#C7222A",
    borderRadius: moderateScale(60),
    width: moderateScale(48),
    height: moderateScale(48),
  },
  uploadButtonText: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(16.8),
    fontWeight: "500",
    color: "#797979",
  },
});
