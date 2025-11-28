import { Modal, StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: scale(2),
  },
  downloadSample: {
    color: "#c7222a",
    fontSize: scale(11),
    alignSelf: "flex-end",
    marginBottom: verticalScale(5),
  },
  uploadContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: moderateScale(1.5),
    borderStyle: "dashed",
    borderColor: "#D5D7DE",
    borderRadius: moderateScale(14),
    padding: moderateScale(16),
    backgroundColor: "#F1F3F6",
  },
  uploadButtonWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
  uploadTitle: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#000000",
    marginBottom: verticalScale(8),
  },
  uploadContent: {
    flex: 1,
    marginRight: scale(14),
  },
  uploadSubtitle: {
    fontSize: moderateScale(12),
    color: "#767D93",
    fontWeight: "600",
  },
  uploadButton: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#C7222A",
    borderRadius: moderateScale(60),
    width: moderateScale(48),
    height: moderateScale(48),
  },
  fileCardContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F7F7",
    padding: moderateScale(12),
    borderRadius: moderateScale(24),
    marginBottom: verticalScale(8),
    shadowColor: "#F7F7F7",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 1,
    elevation: 1,
  },
  iconWrapper: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(16),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: moderateScale(1),
    borderColor: "#FFFFFF",
    marginRight: scale(10),
  },
  fileCardContent: { flex: 1, marginLeft: moderateScale(12) },
  fileName: {
    fontWeight: "600",
    fontSize: moderateScale(14),
    color: "#000000",
  },
  textType: {
    fontSize: moderateScale(10),
    fontWeight: "600",
    color: "#797979",
  },
  fileSize: {
    fontSize: moderateScale(12),
    color: "#555",
    marginRight: scale(8),
  },
  uploadButtonText: {
    fontSize: moderateScale(12),
    fontWeight: "500",
    color: "#797979",
    marginTop: verticalScale(4),
  },
  labels: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(3),
    paddingHorizontal: scale(8),
    gap: scale(8),
    backgroundColor: "#f2f6fe",
    borderRadius: moderateScale(18),
  },
  labelAndSuccessContainer: {
    flexDirection: "row",
  },
  successText: {
    marginLeft: 10,
    fontWeight: "bold",
  },
  errorContainer: {
    gap: 8,
  },
  errorText: {
    color: "#D34528",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  deleteAndReloadContainer: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    gap: scale(10),
    borderWidth: 1,
    borderColor: "#C34528",
    borderRadius: moderateScale(24),
    position: "relative",
  },
  blurContainer: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),

    backgroundColor: "rgba(255, 255, 255, 0.75)",
    borderRadius: moderateScale(10),
    opacity: 0.8,
    zIndex: 1,
    flexDirection: "row",
    justifyContent: "space-between",

    gap: 20,
  },
  deleteIcon: {
    flexDirection: "row",
    // borderWidth: 1,
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    gap: scale(8),
  },
  restartIcon: {
    flexDirection: "row",
    // borderWidth: 1,
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    gap: scale(8),
  },
  delText: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#c7222a",
  },
});

export default styles;
