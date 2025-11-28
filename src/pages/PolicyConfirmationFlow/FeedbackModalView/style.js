import { StyleSheet } from "react-native";
import { fontSize, letterSpacing, lineHeight } from "../../../res/theme/fonts";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(10),
  },
  headerText: {
    color: "#000000",
    fontWeight: "600",
    fontSize: moderateScale(18),
    alignSelf: "flex-start",
    marginHorizontal: scale(16),
    marginVertical: verticalScale(10),
  },
  subHeaderText: {
    color: "#767D93",
    fontWeight: "300",
    fontSize: moderateScale(14),
    alignSelf: "flex-start",
    marginHorizontal: scale(16),
    marginBottom: verticalScale(16),
  },
  NoteText: {
    color: "#4C4C4C",
    fontWeight: "400",
    fontSize: moderateScale(16),
    alignSelf: "flex-start",
    marginHorizontal: scale(16),
  },
  ButtonView: {
    marginTop: verticalScale(20),
    marginBottom: verticalScale(16),
    paddingHorizontal: scale(16),
    marginHorizontal: scale(10),
  },
  SubmitBtnTxt: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    lineHeight: moderateScale(19.2),
  },
  SubmitBtnMainContiner: {
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
  },
  skipBtnText: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    lineHeight: moderateScale(19.2),
  },
  starsContainer: {
    flexDirection: "row",
    alignSelf: "flex-start",
    marginTop: verticalScale(20),
  },
  star: {
    width: scale(30),
    height: verticalScale(30),
    marginHorizontal: scale(15),
  },
  feedback_ListView: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: scale(16),
    marginTop: verticalScale(20),
  },
  ListHeaderText: {
    color: "#4C4C4C",
    fontWeight: "700",
    fontSize: moderateScale(14),
    alignSelf: "flex-start",
    marginVertical: verticalScale(10),
  },
  feedbackItem: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(15),
    borderRadius: moderateScale(40),
    borderWidth: 1,
    borderColor: "#D5D7DE",
    marginVertical: verticalScale(6),
  },
  feedbackItemSelected: {
    borderColor: "#C7222A",
  },
  feedbackItemText: {
    fontSize: moderateScale(14),
    color: "#4C4C4C",
    fontWeight: "500",
  },
  feedbackItemTextSelected: {
    color: "#000000",
  },
  feedback_MsgTxtView: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: scale(16),
    marginTop: verticalScale(20),
  },
  feedback_MsgHeading: {
    backgroundColor: "#FFFFFF",
    color: "#4C4C4C",
    marginBottom: verticalScale(10),
    fontSize: moderateScale(16),
    fontWeight: "500",
  },
  feedback_InputContainer: {
    backgroundColor: "#F1F3F6",
    borderRadius: moderateScale(12),
    padding: scale(12),
  },
  feedback_TextInput: {
    fontSize: moderateScale(14),
    color: "#4C4C4C",
    height: verticalScale(80),
    textAlignVertical: "top",
  },
});
