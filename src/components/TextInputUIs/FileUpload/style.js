import { StyleSheet } from "react-native";
import colors from "../../../res/theme/colors";
import { moderateScale } from "../../../res/scaling-utils";
import { fontSize, fontWeight } from "../../../res/theme/fonts";

// example additions
export const styles = StyleSheet.create({
  fileUploadContainer: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#9AA4B2",
    backgroundColor: "#F6F7F9",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  uploadText: {
    fontSize: 16,
    color: "#111827",
    fontWeight: "500",
  },

  selectedFileContainer: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#9AA4B2",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectedFileName: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
    marginRight: 8,
  },
  deleteBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  deleteText: {
    fontSize: 16,
  },

  infoText: {
    marginTop: 6,
    fontSize: 12,
    color: "#6B7280",
  },
});
