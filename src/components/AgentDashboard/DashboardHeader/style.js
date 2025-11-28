import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  maincontainer: {
    borderWidth: 1,
    gap: moderateScale(12),
    display: "flex",
    elevation: 4,
    zIndex: 100,
  },
  MainChild1: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greetingText: {
    fontSize: moderateScale(22),
    fontWeight: "600",
    lineHeight: moderateScale(22),
    color: "#000",
  },

  nameAndBadgeWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: moderateScale(6),
  },

  nameText: {
    fontSize: moderateScale(22),
    fontWeight: "600",
    color: "#000",
  },
  badgeAndNotificationContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: verticalScale(2),
  },

  badgeContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFE7E5",
    borderRadius: moderateScale(16),
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(4),
    // borderWidth: 1,
    alignSelf: "flex-start",
    gap: scale(6),
  },

  badgeNameStyle: {
    fontSize: moderateScale(15),
    fontWeight: "700",
    lineHeight: moderateScale(16.5),
    color: "#A83ABB",
  },

  mainChild2: {
    flexDirection: "row",
    gap: moderateScale(20),
    paddingHorizontal: scale(6),
  },
  touchableDropdown: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: moderateScale(6),
    backgroundColor: "#FFE7E5",
    borderRadius: moderateScale(24),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },
  sellerIcon: {
    height: moderateScale(14),
    width: moderateScale(14),
  },
  as: {
    fontSize: moderateScale(12.44),
    lineHeight: moderateScale(13.69),
    fontWeight: "500",
    alignSelf: "center",
    color: "#C7222A",
  },
  Dropdown: {
    color: "#C7222A",
    width: scale(10),
    paddingRight: scale(2),
  },
  notificationNum: {
    position: "absolute",
    zIndex: 1,
    height: moderateScale(18),
    width: moderateScale(18),
    padding: moderateScale(1),
    backgroundColor: "#C7222A",
    top: verticalScale(-2),
    right: scale(-6),
    borderRadius: moderateScale(16),
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  notificationBell: {
    height: moderateScale(20),
    width: moderateScale(20),
  },
  notificationText: {
    fontSize: moderateScale(10),
    fontWeight: "600",
    lineHeight: verticalScale(12),
    color: "#FFF",
  },
  notificationContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  btnContainer: {
    flexDirection: "row",
    gap: moderateScale(8),
    alignItems: "center",
    justifyContent: "center",
  },
  raiseATicket: {
    flex: 1,
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: moderateScale(2),
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(11),
    borderRadius: moderateScale(8),
  },
  RaiseATicketIcon: {
    height: moderateScale(12.8),
    width: moderateScale(12.8),
    tintColor: "#FFF",
  },
  RaiseATicketFont: {
    fontSize: moderateScale(13),
    lineHeight: moderateScale(16),
    fontWeight: "500",
    alignSelf: "center",
    color: "#FFF",
  },
  activeButton: {
    backgroundColor: "#FFF",
  },
  activeText: {
    color: "#C7222A",
  },
  activeIcon: {
    tintColor: "#C7222A",
  },
  searchContainer: {
    paddingHorizontal: scale(12),
    borderWidth: 1,
    borderColor: "#E6E6E6",
    borderRadius: moderateScale(20),
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
    gap: moderateScale(8),
    shadowColor: "#5680B3",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: moderateScale(5),
    elevation: 5,
  },
  searchIcon: {
    width: moderateScale(17.5),
    height: moderateScale(17.5),
  },
  searchHere: {
    flex: 1,
    fontSize: moderateScale(12),
    paddingLeft: 0,
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },
});
