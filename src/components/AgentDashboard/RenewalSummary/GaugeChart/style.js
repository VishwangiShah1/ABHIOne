import { StyleSheet } from "react-native";
import { moderateScale, verticalScale } from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    width: moderateScale(250),
    // height: verticalScale(220),
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    borderColor: "#E6E6E6",
    padding: moderateScale(16),
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: moderateScale(225),
    paddingHorizontal: moderateScale(10),
    paddingVertical: verticalScale(3),
    backgroundColor: "#E1E4E8",
    borderRadius: moderateScale(12),
  },
  titleText: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    color: "#000",
  },
  percentageText: {
    position: "absolute",
    fontSize: moderateScale(18),
    fontWeight: "bold",
    bottom: verticalScale(15),
    color: "#000",
  },
});
