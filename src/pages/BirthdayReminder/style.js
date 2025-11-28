import { Platform, StyleSheet } from "react-native";
import { scale, verticalScale } from "../../res/scaling-utils";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    justifyContent: "space-between",
  },
  outerFilterContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
    paddingBottom: verticalScale(10),
  },
  filterContainer: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(12),
    backgroundColor: "#fff",
    borderRadius: scale(16),
    width: "48%",
    alignItems: "center",
  },
  activeFilterContainer: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(12),
    backgroundColor: "#c7222a",
    borderRadius: scale(16),
    width: "49%",
    alignItems: "center",
  },
  activeFilterText: {
    fontSize: scale(14),
    fontWeight: "600",
    color: "#fff",
  },
  filterText: {
    fontSize: scale(14),
    fontWeight: "600",
    color: "#c7222a",
  },
  calenderContainer: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    backgroundColor: "#fff",
    borderRadius: scale(20),
    borderWidth: 1,
    borderColor: "#E6E6E6",
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
  },

  dateTextContainer: {
    paddingHorizontal: scale(12),
    borderRadius: scale(16),
    marginBottom: verticalScale(10),
  },
  dateHeader: {
    fontSize: scale(12),
    fontWeight: "600",
    color: "#4c4c4c",
    marginTop: verticalScale(10),
  },
});
