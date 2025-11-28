import { StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(10),
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#D5D7DE",
    borderRadius: scale(8),
  },
  searchIcon: {
    marginRight: scale(8),
  },
  searchInput: {
    flex: 1,
    fontSize: scale(12),
    lineHeight: verticalScale(20),
    fontWeight: "400",
    color: "#979CAE",
  },
  container: {
    paddingHorizontal: scale(24),
    backgroundColor: "#fff",
    // borderWidth: 1,
    // borderColor: "#D5D7DE",
    borderRadius: scale(16),
  },
  faqContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: verticalScale(18),
    // paddingHorizontal: scale(24),
    // gap: 16,
  },
  expandedContainer: {
    paddingBottom: verticalScale(18),
    gap: scale(8),
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  faqText: {
    fontSize: scale(14),
    lineHeight: 16.8,
    color: "#000",
    fontWeight: "600",
  },

  faqContent: {
    marginTop: verticalScale(8),
    padding: scale(12),
    backgroundColor: "#FFF",
    borderRadius: scale(8),
    // borderWidth: 1,
    borderColor: "#EAEAEA",
  },
  faqDetailText: {
    fontSize: scale(12),
    lineHeight: 14.4,
    fontWeight: "600",
    color: "#797979",
    flexWrap: "wrap",
  },
});
