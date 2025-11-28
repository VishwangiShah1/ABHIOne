import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerCardContainer: {
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(18),
    gap: 18,
    borderRadius: moderateScale(16),
    backgroundColor: "#FFFFFF",
  },
  questionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    textAlign: "center",
  },
  questionText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#000",
    width: "90%",
  },
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  answerText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
    flexWrap: "wrap",
    lineHeight: moderateScale(14),
    color: "#797979",
  },
});
