import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    // borderWidth: 1,
    gap: verticalScale(8),
  },
  item: {
    padding: 8,
    backgroundColor: "#f8f9fa", // Background color
    borderWidth: 2,
    borderRadius: moderateScale(12),
    borderColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    gap: scale(6),
  },

  text: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: "#2E2E2E",
    // borderWidth: 1,
  },
  downloadBackground: {
    height: verticalScale(30),
    width: scale(30),
    borderRadius: moderateScale(15),
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  noDocumentsText: {
    // borderWidth: 1,
    backgroundColor: "#fff6c7",
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(5),
  },
});
