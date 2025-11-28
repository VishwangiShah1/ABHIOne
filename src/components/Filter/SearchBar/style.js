import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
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
    zIndex: 99,
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
    height: verticalScale(24),
    width: scale(24),
    zIndex: 99,
  },
  input: {
    fontWeight: "600",
    lineHeight: verticalScale(13.8),
    fontSize: moderateScale(12),
    color: "#797979",
    zIndex: 99,
  },
  dropdownContainer: {
    marginTop: verticalScale(8),
    zIndex: 99,
  },
  dropdownItem: {
    height: verticalScale(35),
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(10),
    zIndex: 99,
  },
  dropdownText: {
    fontSize: moderateScale(12),
    lineHeight: verticalScale(12),
    marginHorizontal: scale(2),
    color: "#333",
    zIndex: 99,
  },
});
