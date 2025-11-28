import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    borderRadius: scale(16),
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  title: {
    fontSize: moderateScale(22),
    fontWeight: "600",
  },
  exploreMore: {
    color: "#D52B1E",
    fontWeight: "600",
    fontSize: moderateScale(14),
  },
  cardWrapper: {
    gap: scale(12),
  },
  card: {
    backgroundColor: "white",
    borderRadius: scale(12),
    padding: scale(12),
    width: scale(240),
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(8),
    gap: scale(8),
  },
  icon: {
    width: scale(28),
    height: scale(28),
    resizeMode: "contain",
    opacity: 0.5,
  },
  comingSoon: {
    fontSize: moderateScale(12),
    color: "#666",
  },
  cardTitle: {
    fontWeight: "500",
    fontSize: moderateScale(18),
    marginBottom: verticalScale(4),
    color: "#4c4c4c",
  },
  cardDescription: {
    fontSize: moderateScale(14),
    color: "#666",
  },
  comingSoonBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff9e6",
    borderColor: "#FFD8A9",
    borderWidth: 1,
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: scale(10),
    marginLeft: scale(8),
  },
  comingSoonText: {
    fontSize: moderateScale(12),
    color: "#333",
    fontWeight: "600",
  },
});
