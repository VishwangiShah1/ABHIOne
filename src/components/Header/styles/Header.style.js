import { StyleSheet } from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  topContainer: {
    width: "100%",
    // height: verticalScale(58),
    justifyContent: "space-between",
    flexDirection: "row",
    // borderWidth: 1,
  },
  topRightContainer: {
    // width: "100%",
    flex: 1 / 1.2,
    paddingBottom: verticalScale(18),
    gap: moderateScale(10),
    flexDirection: "row",
    // borderWidth: 1,
    alignItems: "center",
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
    // borderWidth: 1,
  },
  backBarContainerRight: {
    width: scale(34),
    height: scale(34),
    borderRadius: moderateScale(7),
    alignItems: "center",
    justifyContent: "center",
    // borderWidth: 1,
  },
  logo: {
    width: scale(7.41),
    height: verticalScale(12),
    resizeMode: "cover",
  },
  textContainer: {
    paddingVertical: verticalScale(9),
  },
  textContent: {
    fontSize: moderateScale(20),
    fontWeight: "600",
  },
});
