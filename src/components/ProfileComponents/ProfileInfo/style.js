import { StyleSheet } from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../res/scaling-utils";

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#fff",
    padding: moderateScale(16),
    borderRadius: moderateScale(16),
    // borderWidth: 1,
  },
  PicAndLangContainer: {
    // borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: verticalScale(16),
    paddingBottom: verticalScale(5),
  },
  profilePicContainer: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(40),
    backgroundColor: "#f7f7f7",

    justifyContent: "center",
    alignItems: "center",
  },
  resetContainer: {
    flexDirection: "row",
    gap: scale(8),
  },
  resetButton: {
    backgroundColor: "#c7222a",
    height: moderateScale(23),
    width: moderateScale(23),
    borderRadius: moderateScale(5),
    alignItems: "center",
    justifyContent: "center",
  },
  resetText: {
    color: "#C7222A",
    fontSize: scale(13),
    fontWeight: "600",
  },
  languageText: {
    color: "#2E2E2E",
    fontSize: scale(13),
    fontWeight: "600",
  },

  sectionContainer: {
    // marginBottom: moderateScale(16),
    // borderWidth: 1,
    gap: verticalScale(16),
  },
  scrollViewContent: {
    gap: verticalScale(16),
  },
  dropdownAndSaveContainer: {
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between",
    // elevation: 1,

    gap: 16,
  },
  dropdownContainer: {
    width: scale(100),
    height: verticalScale(36),
    justifyContent: "center",
  },
  saveButton: {
    backgroundColor: "#C7222A",
    paddingHorizontal: moderateScale(16),
    paddingVertical: verticalScale(8),
    justifyContent: "center",
    alignItems: "center",

    borderRadius: moderateScale(8),
  },
  savebtnText: {
    color: "#fff",
    fontSize: scale(14),
    fontWeight: "600",
  },

  rowContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),

    // elevation: 1,
    // borderWidth: scale(1),
  },
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(20),
    backgroundColor: "#FFE7E5",
    marginRight: scale(12),
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: scale(12),
    color: "#4c4c4c",
    marginBottom: verticalScale(2),
    fontWeight: "500",
    lineHeight: verticalScale(14),
  },
  value: {
    fontSize: scale(13),
    fontWeight: "500",
    color: "#000",
    lineHeight: verticalScale(18),
  },

  versionSection: {
    justifyContent: "center",
    alignItems: "center",
    // borderWidth: 1,
    marginBottom: verticalScale(20),
    gap: verticalScale(20),
    marginTop: verticalScale(20),
  },
  versionText: {
    fontSize: moderateScale(12),
    fontWeight: "400",
    color: "#4c4c4c",
  },
});

export default styles;
