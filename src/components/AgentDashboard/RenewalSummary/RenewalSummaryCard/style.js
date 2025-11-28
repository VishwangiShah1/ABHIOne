import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../../res/scaling-utils";
// import { scale, verticalScale, moderateScale } from "react-native-size-matters";

export const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    padding: moderateScale(16),
    width: moderateScale(300),
    // height: verticalScale(220),
    borderWidth: 1,
    borderColor: "#E6E6E6",
  },
  titleContainer: {
    backgroundColor: "#E1E4E8",
    borderRadius: moderateScale(20),
    paddingVertical: verticalScale(3),
    paddingHorizontal: scale(10),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(12),
    // borderWidth: 1,
  },
  titleText: {
    fontWeight: "600",
    fontSize: moderateScale(15),
    color: "#000",
  },
  titleCount: {
    fontWeight: "bold",
    fontSize: moderateScale(16),
    color: "#000",
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: verticalScale(6),
    borderBottomWidth: 0.5,
    borderBottomColor: "#E0E0E0",
  },
  labelText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: "#333",
  },
  valueText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#000",
  },
});
