import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: verticalScale(10),
  },
  tabContainer: {
    // borderWidth: 1,
    gap: scale(8),
  },
  tab: {
    paddingVertical: verticalScale(5),
    paddingHorizontal: scale(12),
    borderRadius: moderateScale(8),
  },
  activeTab: {
    backgroundColor: "#C7222A",
  },
  tabText: {
    fontSize: moderateScale(16),
    color: "#000",
    fontWeight: "600",
    lineHeight: moderateScale(24),
  },
  activeTabText: {
    color: "#fff",
    fontWeight: "600",
  },
  contentContainer: {
    paddingVertical: verticalScale(24),
    gap: verticalScale(16),
  },
  card: {
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(16),
    backgroundColor: "#E1E4E8",
    justifyContent: "space-between",
    flexDirection: "row",
    borderRadius: moderateScale(20),
    alignItems: "center",
    width: "82%",
  },
  cardText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: "#4D4D4D",
    width: "80%",
  },
  countsText: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    width: "20%",
    textAlign: "right",
  },
});
