import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

const styles = StyleSheet.create({
  OuterSection: {
    backgroundColor: "#fff",
    borderRadius: moderateScale(10),
    gap: verticalScale(10),
    paddingVertical: verticalScale(16),
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(24),
  },
  tab: {
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(16),
    borderRadius: moderateScale(24),
    backgroundColor: "#E6E6E6",
  },
  activeTab: {
    backgroundColor: "#FFE7E5",
    borderWidth: 1,
    borderColor: "#C7222A",
  },
  tabText: {
    fontSize: moderateScale(12),
    color: "#2E2E2E",
    fontWeight: "600",
  },
  activeTabText: {
    color: "#9B4C44",
    fontWeight: "600",
  },
  content: {},
  tabsScrollContainer: {
    flexGrow: 1,
  },
});

export default styles;
