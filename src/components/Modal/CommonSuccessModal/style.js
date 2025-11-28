import { StyleSheet } from "react-native";
import { moderateScale, verticalScale, scale } from "react-native-size-matters";
import { spacingScale } from "../../../res/ScaledSheet";
import { borderRadius } from "../../../res/dimension";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  modalContent: {
    paddingTop: moderateScale(16),
    paddingBottom: moderateScale(20),
    alignItems: "center",
    backgroundColor: "#1F874C",
    borderTopLeftRadius: borderRadius.borderRadius40,
    borderTopRightRadius: borderRadius.borderRadius40,
    height: 180,
  },
  CongratulationsTxt: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    marginTop: verticalScale(10),
    marginHorizontal: scale(8),
    color: "#fff",
  },
  SuccessImgView: {
    height: 70,
    backgroundColor: "#fff",
  },
  icon: {
    width: spacingScale.l4,
    height: spacingScale.l4,
    resizeMode: "contain",
    alignSelf: "center",
    marginTop: -60,
  },
  EndorsementNumberView: {
    backgroundColor: "#fff",
  },
  EndorsementNumberTxt: {
    fontSize: moderateScale(14),
    fontWeight: "400",
    alignItems: "center",
    alignSelf: "center",
    color: "#2E2E2E",
    marginHorizontal: 20,
  },
  modalButton: {
    marginHorizontal: scale(20),
    marginVertical: verticalScale(20),
  },
});
