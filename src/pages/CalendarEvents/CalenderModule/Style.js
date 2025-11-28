import { Platform, StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    paddingBottom: verticalScale(-30),
  },
  todayBtn: {
    paddingLeft: scale(10),
    paddingRight: scale(10),
    paddingVertical: verticalScale(2),
    borderRadius: moderateScale(20),
    backgroundColor: "#C7222A",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFE7E5",
    alignSelf: "center",
  },
  addEventBtn: {
    paddingLeft: scale(2),
    paddingRight: scale(4),
    paddingVertical: verticalScale(2),
    borderRadius: moderateScale(20),
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#C7222A",
    borderWidth: 1,
    alignSelf: "center",
  },
  buttonContent: {
    flexDirection: "row",
    paddingVertical: verticalScale(5),
    marginHorizontal: scale(5),
  },
  buttonText: {
    fontSize: moderateScale(13),
    lineHeight: verticalScale(16),
    fontWeight: "700",
    alignSelf: "center",
    color: "#C7222A",
  },
  header: {
    justifyContent: "space-between",
    flexDirection: "row",
    paddingHorizontal: verticalScale(8),
    paddingBottom: verticalScale(5),
  },
  navContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginRight: scale(18),
  },
  navButton: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(4),
  },
  navText: {
    fontSize: moderateScale(34),
    lineHeight: verticalScale(34),
    fontWeight: "600",
    color: "#c7222a",
  },
  title: {
    alignSelf: "center",
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#2E2E2E",
  },
  calendarContainer: {
    flex: 1,
    borderColor: "#F1F3F6",
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(16),
    marginTop: verticalScale(8),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(16),
    marginBottom: verticalScale(16),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  headerContainer: {
    borderColor: "transparent",
  },
  bodyContainerMonth: {
    borderColor: "transparent",
    marginTop: verticalScale(8),
    marginRight: scale(-4),
  },
  calendarCellMonth: {
    backgroundColor: "#F7F7F7",
    borderRadius: moderateScale(4),
    height: verticalScale(67),
    marginRight: scale(4),
    borderColor: "transparent",
  },
  eventCellMonth: {
    padding: moderateScale(2),
    marginHorizontal: moderateScale(2),
    backgroundColor: "#c7222a",
    justifyContent: "center",
    alignItems: "center",
  },
  modalStyle: {
    backgroundColor: "#fff",
    borderTopLeftRadius: moderateScale(40),
    borderTopRightRadius: moderateScale(40),
  },
  EventListHeaderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: scale(16),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(8),
  },
  headerTitle: {
    fontWeight: "600",
    fontSize: moderateScale(16),
    lineHeight: verticalScale(22),
    color: "#2E2E2E",
  },
  closeButton: {
    backgroundColor: "#F1F3F6",
    borderRadius: moderateScale(70),
    height: moderateScale(26),
    width: moderateScale(26),
    justifyContent: "center",
    alignItems: "center",
  },
  EventListFooterContainer: {
    marginHorizontal: scale(16),
    paddingVertical: verticalScale(16),
    rowGap: verticalScale(16),
  },
});

export const monthTheme = {
  palette: {
    primary: {
      main: "#C7222A",
      contrastText: "#fff",
    },
    nowIndicator: "#3478f6",
    gray: {
      100: "#f7f7f7",
      200: "#e0e0e0",
      300: "#c2c2c2",
      500: "#a6a6a6",
      800: "#2E2E2E",
    },
    moreLabel: "#C7222A",
  },
  isRTL: false,
  typography: {
    fontFamily: "System",
    xs: { fontSize: 8 },
    sm: { fontSize: 11, fontWeight: "600" },
    xl: {
      fontSize: 16,
      paddingTop: verticalScale(5),
    },
    moreLabel: {
      fontSize: 12,
      flex: 1,
      marginHorizontal: scale(2),
      fontWeight: "600",
    },
  },
};

// You can export other themes too if needed
export const weekTheme = {
  ...monthTheme,
  typography: {
    ...monthTheme.typography,
    xs: {
      fontSize: 12,
      fontWeight: "600",
    },
  },
};

export const getThemeForMode = (mode) => {
  switch (mode) {
    case "month":
      return monthTheme;
    case "week":
      return weekTheme;
    default:
      return monthTheme;
  }
};
