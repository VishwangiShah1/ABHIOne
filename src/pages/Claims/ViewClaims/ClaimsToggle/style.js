import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

const styles = StyleSheet.create({
  OuterSection: {
    flex: 1,
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(8),
    backgroundColor: "#fff",
    borderRadius: moderateScale(24),
  },
  tab: {
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(16),
    borderRadius: moderateScale(24),
  },
  activeTab: {
    backgroundColor: "#000",
  },
  tabText: {
    fontSize: moderateScale(14),
    color: "#979cae",
    fontWeight: "600",
  },
  activeTabText: {
    color: "#fff",
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingTop: verticalScale(16),
  },
});

export default styles;
