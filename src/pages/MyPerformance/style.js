import { Platform, StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    paddingBottom: verticalScale(-30),
  },
  headerWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: verticalScale(8),
    marginHorizontal: scale(10),
    marginTop: 20,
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
    fontSize: moderateScale(16),
    color: "#767D93",
  },
  activeTabText: {
    color: "#C7222A",
    fontWeight: "600",
  },
  content: {
    flex: 1,
    marginTop: verticalScale(10),
    borderRadius: 16,
  },
});

export default styles;
