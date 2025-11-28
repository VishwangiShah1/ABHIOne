import { StyleSheet } from "react-native";
import { fontSize, lineHeight } from "../../../res/theme/fonts";

export const styles = StyleSheet.create({
  subHeading: {
    fontWeight: "600",
    fontSize: 14,
    lineHeight: 16.5,
    color: "#0A6A34",
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    
  },
  buttonText: {
    fontSize: fontSize.font14,
    fontWeight: "400",
    lineHeight: lineHeight.lineHeight16dot8,
    color: "#000",
    
  },
});
