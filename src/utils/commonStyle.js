import { Platform, StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    // flex: 1,
    backgroundColor: "#F1F3F6",
  },
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    paddingBottom: verticalScale(-30),
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: scale(-16),
    // borderWidth:2,
    paddingHorizontal: scale(16),
    // backgroundColor:""
  },
  titleContainer: {
    borderWidth: 1,
    width: "66%",
  },
  titleText: {
    fontSize: moderateScale(22),
    lineHeight: verticalScale(28),
    fontWeight: "600",
  },
  exploreContainer: {
    borderWidth: 1,
    width: "34%",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  exploreText: {
    fontSize: moderateScale(14),
    lineHeight: verticalScale(24),
    fontWeight: "400",
    color: "#C7222A",
  },
  exploreIcon: {
    width: 6.67,
    width: 4.3,
  },
});
