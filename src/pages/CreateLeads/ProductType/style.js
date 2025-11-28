import { StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(17),
    gap: scale(8),
    borderRadius: 20,
    backgroundColor: "#f1f3f6",
    // borderWidth:1
  },
  textContainer: {
    height: verticalScale(20),
    marginTop: verticalScale(5),
  },
  animatedText: {
    fontSize: scale(14),
    lineHeight: 16.8,
    fontWeight: "600",
  },
});
