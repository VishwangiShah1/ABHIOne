import { Platform, StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../res/scaling-utils";
import { pl } from "date-fns/locale";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
    paddingBottom: verticalScale(20),
  },
  searchContainer: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    borderRadius: scale(10),
    backgroundColor: "#FAFAFA",
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
  },
  placeholderStyle: {
    fontSize: scale(12),
    color: "#000",
    fontWeight: "400",
    lineHeight: scale(16),
    // flex: 1,
  },
});
