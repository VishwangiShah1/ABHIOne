import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: verticalScale(3),
  },
  headerText: {
    fontSize: moderateScale(20),
    lineHeight: verticalScale(24),
    fontWeight: "500",
    marginBottom: verticalScale(10),
  },
  notesList: {
    gap: verticalScale(10),
  },
  noteCard: {
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    padding: moderateScale(12),
    elevation: 4, // Shadow for Android
    shadowColor: "#000", // Shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 1.84,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(8),
  },
  column: {
    width: "37%",
  },
  subHeadingText: {
    fontSize: scale(16),
    lineHeight: verticalScale(22),
    fontWeight: "600",
    color: "#2E2E2E",
    marginBottom: verticalScale(10),
  },
  titleText: {
    fontSize: scale(11),
    fontWeight: "400",
    lineHeight: verticalScale(16),
    color: "#4C4C4C",
  },
  subtitleText: {
    fontSize: scale(13),
    fontWeight: "600",
    lineHeight: verticalScale(16),
    color: "#4C4C4C",
    flexWrap: "wrap",
  },
});
