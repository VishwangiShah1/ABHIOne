import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(16),
    // borderWidth: 1,
    paddingBottom: verticalScale(16),
  },
  shareText: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: "#979cae",
    marginBottom: verticalScale(16),
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: verticalScale(10),
    gap: moderateScale(8),
  },
  icon: {
    marginRight: verticalScale(10),
    color: "#000", // Default icon color
  },
  text: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: "#979cae",
  },
  selectedText: {
    color: "#c7222a",
  },
  iconBackground: {
    height: verticalScale(24),
    width: scale(24),
    backgroundColor: "#f2f6fe",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: moderateScale(6),
  },
});
