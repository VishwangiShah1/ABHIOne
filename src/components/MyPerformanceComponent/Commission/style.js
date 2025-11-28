import { StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  container: {
    padding: moderateScale(16),
    backgroundColor: "#fff",
    // flex: 1,
    borderRadius: moderateScale(16),
    gap: verticalScale(16),
  },
  title: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    marginBottom: verticalScale(12),
  },
  btn: {
    backgroundColor: "#c7222a",
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    borderRadius: moderateScale(12),
    width: "60%",
  },
  btnText: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    color: "#fff",
  },
  loaderContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
});
