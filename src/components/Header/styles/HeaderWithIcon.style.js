import { StyleSheet } from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  topContainer: {
    width: "100%",
    height: verticalScale(58),
    gap: moderateScale(10),
    flexDirection: "row",
    // borderWidth: 1,
    justifyContent: "space-between",
    paddingRight: 16,
  },
  backBarContainer: {
    width: scale(34),
    height: scale(34),
    backgroundColor: "#ffffff",
    borderRadius: moderateScale(7),
    alignItems: "center",
    justifyContent: "center",
    elevation: 10,
    shadowColor: "grey",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  logo: {
    width: scale(7.41),
    height: verticalScale(12),
    resizeMode: "cover",
  },
  textContainer: {
    paddingVertical: verticalScale(7),
  },
  textContent: {
    fontSize: moderateScale(16),
    fontWeight: "600",
  },
});
