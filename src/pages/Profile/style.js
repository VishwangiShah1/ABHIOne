import { StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    // paddingTop: verticalScale(14),
    marginHorizontal: scale(16),
    // borderWidth: 1,
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    // borderBottomWidth: 1,
    // borderBottomColor: "#D3D3D3",
    paddingBottom: verticalScale(8),
    // marginHorizontal: scale(10),
    // borderWidth: 1,
  },
  tab: {
    paddingBottom: verticalScale(8),
    paddingHorizontal: scale(10),
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#C7222A",
  },
  tabText: {
    fontSize: moderateScale(14),
    color: "#767D93",
  },
  activeTabText: {
    color: "#C7222A",
    fontWeight: "600",
  },
  content: {
    flex: 1,
    // padding: scale(16),
    // borderWidth: 1,
    paddingTop: verticalScale(16),
  },
});

export default styles;
