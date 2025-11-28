import { StyleSheet } from "react-native";
import { moderateScale, scale } from "../../../res/scaling-utils";

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    padding: moderateScale(14),
    borderTopLeftRadius: moderateScale(7),
    borderTopRightRadius: moderateScale(21),
    borderBottomRightRadius: moderateScale(21),
    borderBottomLeftRadius: moderateScale(21),
  },
  disabledCard: {
    backgroundColor: "#E5E5E5",
  },
  textContainer: {
    flex: 1,
  },
  iconContainer: {
    justifyContent: "center",
    marginRight: scale(10),
  },
  text: {
    fontSize: moderateScale(14),
    color: "#2E2E2E",
    fontWeight: "500",
    flex: 1,
  },
  disabledText: {
    color: "#808080",
  },
});

export default styles;
