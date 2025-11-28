import { StyleSheet } from "react-native";
import {
    fontSize,
    letterSpacing,
    lineHeight,
} from "../../../res/theme/fonts";
import {
    moderateScale,
    scale,
    verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
    container: { paddingHorizontal: scale(10), },
    headerText: {
        color: "#000000",
        fontWeight: "600",
        fontSize: 22,
        alignSelf: "flex-start",
        marginHorizontal: 16,
        marginVertical: 10,
        // paddingTop: verticalScale(16),
        // paddingBottom: verticalScale(5),
        // lineHeight: lineHeight.lineHeight24,
        // letterSpacing: letterSpacing.onedot5,
    },
    subHeaderText: {
        color: "#767D93",
        fontWeight: "300",
        fontSize: 16,
        alignSelf: "flex-start",
        marginHorizontal: 16,
        marginBottom: 16,
        // lineHeight: lineHeight.lineHeight24,
        // letterSpacing: letterSpacing.onedot5,
        // paddingVertical: verticalScale(16),
    },
    NoteText: {
        color: "#4C4C4C",
        fontWeight: "400",
        fontSize: 18,
        // lineHeight: lineHeight.lineHeight24,
        // letterSpacing: letterSpacing.onedot5,
        alignSelf: "flex-start",
        marginHorizontal: 16,
        height: 48
    },
    ButtonView: {
        marginTop: scale(20),
        marginBottom: scale(16),
        paddingHorizontal: scale(16),
        marginHorizontal: scale(10),
    },
    SubmitBtnTxt: {
        fontSize: fontSize.font16,
        fontWeight: "600",
        lineHeight: lineHeight.lineHeight19dot2,
    },
    SubmitBtnMainContiner: {
        borderRadius: moderateScale(12),
        paddingVertical: verticalScale(12),
        paddingHorizontal: scale(16),
    },
    skipBtnText: {
        fontSize: fontSize.font16,
        fontWeight: "600",
        lineHeight: lineHeight.lineHeight19dot2,
    },
    starsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        // alignItems: 'flex-start',
        alignSelf: "flex-start",
        marginTop: 20,
    },
    star: {
        width: 40,
        height: 40,
        marginHorizontal: 15,
    },
    feedback_ListView: {
        backgroundColor: "#FFFFFF",
        marginHorizontal: scale(16),
        marginTop: 20,
    },
    ListHeaderText: {
        color: "#4C4C4C",
        fontWeight: "700",
        fontSize: 16,
        alignSelf: "flex-start",
        marginVertical: 10,
    },
    feedbackItem: {
        paddingHorizontal: 16,
        paddingVertical: 15,
        borderRadius: 40,
        borderWidth: 1,
        borderColor: "#D5D7DE",
        marginVertical: 6,
    },
    feedbackItemSelected: {
        borderColor: "#C7222A",
    },
    feedbackItemText: {
        fontSize: 16,
        color: "#4C4C4C",
        fontWeight: "500",
    },
    feedbackItemTextSelected: {
        color: "#000000"
    }, 
    feedback_MsgTxtView: {
        backgroundColor: "#FFFFFF",
        marginHorizontal:scale(16),
        marginTop: 20,
    },
    feedback_MsgHeading: {
        backgroundColor: "#FFFFFF",
        color:"#4C4C4C",
        marginBottom: 10,
        fontSize: 16,
        fontWeight: "500",
    },
    feedback_InputContainer: {
        backgroundColor: '#F1F3F6', 
        borderRadius: 12,
        padding: 12,
      },
      feedback_TextInput: {
        fontSize: 16,
        color: '#4C4C4C', 
        height: 80, 
        textAlignVertical: 'top', 
      },
});