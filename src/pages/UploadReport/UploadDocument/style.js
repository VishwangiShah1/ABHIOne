import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

const styles = StyleSheet.create({
  container: {
    padding: scale(2),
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
  demoDownload: {
    paddingBottom: verticalScale(2),
  },
  demoDownloadText: {
    fontSize: moderateScale(11),
    alignSelf: "flex-end",
    color: "#c7222a",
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
});

export default styles;
