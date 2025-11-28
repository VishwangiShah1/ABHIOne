import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: scale(16),
    backgroundColor: "#fff",
    borderRadius: moderateScale(12),
    gap: verticalScale(16),
  },
  listContainer: {
    paddingVertical: verticalScale(8),
  },
  stepInfoContainer: {
    marginVertical: 10,
  },
  stepContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  dotContainer: {
    alignItems: "center",
    marginRight: scale(16),
  },
  dot: {
    width: moderateScale(24),
    height: moderateScale(24),
    borderRadius: moderateScale(12),
    backgroundColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
  },
  dotText: {
    color: "#000",
    fontSize: moderateScale(12),
    fontWeight: "bold",
  },
  verticalLine: {
    width: scale(2),
    height: verticalScale(40),
    // backgroundColor: "#ccc",
  },
  active: {
    backgroundColor: "#ffce42",
  },
  infoContainer: {
    flex: 1,
    gap: verticalScale(4),
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    lineHeight: moderateScale(18),
  },
  triangleShape: {
    width: scale(0),
    height: verticalScale(0),
    borderLeftWidth: scale(12),
    borderRightWidth: scale(12),
    borderBottomWidth: scale(12),
    borderStyle: "solid",
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#FFF4CE50",
    marginLeft: scale(15),
  },
  commentContainer: {
    backgroundColor: "#FFF4CE50",
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    borderRadius: moderateScale(8),
  },
  commentText: {
    fontSize: moderateScale(14),
    fontWeight: "400",
    lineHeight: verticalScale(20),
    color: "#2E2E2E",
  },
  date: {
    fontSize: moderateScale(11),
    color: "#4c4c4c",
    fontWeight: "400",
    lineHeight: moderateScale(13),
  },
  titleCompleted: {
    color: "#1f874c",
  },
  titleActive: {
    color: "#f7a500",
  },
  titleError: {
    color: "#c7222a",
  },
  titleNext: {
    color: "grey",
  },
  titleDefault: {
    color: "#4c4c4c",
  },
  completed: {
    backgroundColor: "#4caf50",
  },
  active: {
    backgroundColor: "#ffce42",
  },
  error: {
    backgroundColor: "#c7222a",
  },
  next: {
    backgroundColor: "grey",
  },
  default: {
    backgroundColor: "#ccc",
  },
});
