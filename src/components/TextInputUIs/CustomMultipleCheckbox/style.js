import { Platform, StyleSheet } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";
import { verifyDocumentType } from "@apollo/client/react/parser";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F1F3F6",
    borderRadius: moderateScale(20),
    paddingVertical: Platform.OS === "android" ? 16 : 16,
    paddingHorizontal: scale(16),
    position: "relative",
  },
  dropdownContainer: {
    borderWidth: 0,
    width: "90%",
    borderRadius: moderateScale(20),
    left: scale(17),
    marginBottom: verticalScale(55),
  },
  selectedValueStyle: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingVertical: verticalScale(8),
  },
  selectedText: {
    fontSize: moderateScale(14),
    color: "#2E2E2E",
    fontWeight: "600",
    marginTop: verticalScale(8),
  },
  hiddenSelectedStyle: {
    display: "none",
  },
  selectedItemContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    paddingVertical: verticalScale(4),
  },
  itemContainer: {
    borderWidth: 1,
  },
});
