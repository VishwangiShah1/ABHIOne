import { StyleSheet, Platform } from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../res/scaling-utils";

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-start",
  },
  modalContent: {
    height: Platform.OS == "ios" ? "18%" : "15%",
    backgroundColor: "#fff",
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    justifyContent: "center",
  },
  profileContainer: {
    marginTop: Platform.OS == "ios" ? verticalScale(40) : 0,
    marginHorizontal: moderateScale(16),
    alignItems: "center",
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: verticalScale(10),
  },
  tappableView: {
    paddingVertical: verticalScale(15),
    borderRadius: 10,
    flex: 1,
    marginHorizontal: moderateScale(5),
    alignItems: "center",
    gap: verticalScale(5),
  },
  viewImage: {
    alignItems: "center",
  },
  viewText: {
    color: "#797979",
    fontSize: moderateScale(13),
    lineHeight: verticalScale(14.3),
    fontWeight: "500",
    textAlign: "center",
  },
});

export default styles;
