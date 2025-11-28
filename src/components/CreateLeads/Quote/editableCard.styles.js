import { StyleSheet } from "react-native";
import { borderRadius } from "../../../res/dimension";
import { fontSize, lineHeight } from "../../../res/theme/fonts";
import { scale } from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  card: {
    // flex: 1,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: borderRadius.borderRadius16,
    // iOS shadow
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    gap: 14,
    shadowOpacity: 0.1,
    shadowRadius: 16,
    // Android shadow
    elevation: 2,
  },
  imageContainer: { flexDirection: "row" },
  frontImageContainer: {
    backgroundColor: "#f1f3f6",
    alignItems: "center",
    justifyContent: "center",
    padding: scale(7),
    borderRadius: borderRadius.borderRadius20,
    zIndex: 999,
  },
  frontImage: {
    width: scale(20),
    height: scale(20),
    gap: 0,
  },
  backImageContainer: {
    position: "absolute",
    left: scale(14),
    backgroundColor: "#f1f3f6",
    alignItems: "center",
    justifyContent: "center",
    padding: scale(7),
    borderRadius: borderRadius.borderRadius20,
  },
  backImage: {
    width: scale(20),
    height: scale(20),
    gap: 0,
  },
  textContainer: {
    left: 10,
    flex: 1,
    zIndex: 100,
  },
  title: {
    fontWeight: "600",
    color: "#979CAE",
    fontSize: fontSize.font12,
    lineHeight: lineHeight.lineHeight14dot4,
  },
  description: {
    fontWeight: "600",
    fontSize: fontSize.font12,
    lineHeight: lineHeight.lineHeight14dot4,
    color: "#2E2E2E",
  },
  editButton: {
    padding: 5,
  },
});
