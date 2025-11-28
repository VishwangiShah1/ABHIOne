import { StyleSheet } from "react-native";
import { spacingScale, spacingVerticalScale } from "../../../res/ScaledSheet";
import {
  scale,
  verticalScale,
  moderateScale,
} from "../../../res/scaling-utils";
export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: spacingVerticalScale.space_14,
    marginHorizontal: spacingScale.m3,
  },
  scrollViewContent: {
    // flexGrow: 1,
    // paddingHorizontal: moderateScale(16),
    // paddingVertical: moderateScale(10),
  },
  congratulationView: {
    backgroundColor: "#f0f0f0",
    padding: moderateScale(16),
    borderRadius: moderateScale(8),
    marginVertical: moderateScale(10),
  },
  FailedView: {
    backgroundColor: "#f0f0f0",
    padding: moderateScale(16),
    borderRadius: moderateScale(8),
    marginVertical: moderateScale(10),
  },
  MainHeading: {
    fontSize: moderateScale(14),
    color: "#333",
    textAlign:"center",
    fontWeight: "bold",
    marginBottom:20
  },
  SubHeading: {
    fontSize: moderateScale(14),
    color: "#333",
    textAlign:"center",
    marginBottom:20
  },
  fixedButtonsContainer: {
    paddingVertical: moderateScale(10),
    backgroundColor: "#fff",
  },
  continueBtnContainer: {
    marginBottom: moderateScale(10),
  },
  tryAgainBtnContainer: {
    marginBottom: moderateScale(10),
  },
  Policy_Success: {
    width: "100%",
    resizeMode: "cover",
    height:280,
    marginVertical: 25
  },
  Policy_Failed: {
    width: "100%",
    resizeMode: "cover",
    height:280,
    marginVertical: 25
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", 
  },
  modalContent: {
    width: "90%",
    padding: moderateScale(20),
    backgroundColor: "white",
    borderRadius: moderateScale(10),
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalText: {
    fontSize: moderateScale(18),
    marginBottom: verticalScale(14),
    textAlign: "center",
    fontWeight:"700",
    color: "#000000"
  },
  modalSubText: {
    fontSize: moderateScale(16),
    marginBottom: verticalScale(16),
    textAlign: "center",
    color:"#4C4C4C"
  },
  modalButton: {
    borderRadius: moderateScale(5),
    padding: moderateScale(10),
  },
  modalButtonText: {
    color: "#C7222A",
    fontSize: moderateScale(14),
    textAlign: "center",
    fontWeight:"700"
  },
  
});