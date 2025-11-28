import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: verticalScale(3),
  },
  headerText: {
    fontSize: moderateScale(18),
    lineHeight: verticalScale(20),
    fontWeight: "400",
  },
  billList: {
    gap: verticalScale(16),
  },
  billCard: {
    gap: verticalScale(8),
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(16),
    elevation: 4, // Shadow for Android
    shadowColor: "#000", // Shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 1.84,
  },
  billText: {
    paddingLeft: scale(4),
    fontSize: moderateScale(16),
    lineHeight: verticalScale(18),
    fontWeight: "400",
  },
  addIcon: {
    marginLeft: scale(5),
    borderRadius: moderateScale(20),
    backgroundColor: "#c7222a",
    justifyContent: "center",
    alignItems: "center",
  },
});
