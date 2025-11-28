import { Platform, StyleSheet } from "react-native";
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? 0 : verticalScale(14),
    marginHorizontal: scale(16),
  },
  policySummaryContainer: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  policyDetailsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  inputContainer: {
    flex: 1,
    fontSize: 14,
    color: "#F1F3F6",
    marginTop: 14,
  },
  notesInput: {
    color: "#000",
  },
  currentPolicyContainer: {
    backgroundColor: "#F1F3F6",
    borderRadius: 20,
    marginTop: 14,
    paddingVertical: Platform.OS === "android" ? 12 : 16,
    paddingHorizontal: 16,
    position: "relative",
  },
  currentPolicyInput: {
    color: "#000",
  },
  notesContainer: {
    backgroundColor: "#F1F3F6",
    borderRadius: 20,
    marginTop: 14,
    paddingVertical: Platform.OS === "android" ? 12 : 16,
    paddingHorizontal: 16,
    position: "relative",
  },
  rowContainer: {
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  inlineContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  inputField: {
    flex: 1,
    marginRight: moderateScale(10),
  },
  notesStyles: {
    height: 400,
  },
  otpContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingVertical: Platform.OS === "android" ? 12 : 16,
    marginTop: 10,
    paddingHorizontal: 10,
    borderRadius: 22,
    backgroundColor: "#C7222A",
  },
  otpButton: {
    fontSize: 13,
    lineHeight: 16,
    fontWeight: "500",
    alignSelf: "center",
    color: "#FFF",
  },
  input: {
    flex: 1,
  },

  genericInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#fff",
    color: "#000",
  },
  errorText: {
    color: "#C7222A",
    fontSize: 12,
    marginHorizontal: 16,
  },
  inputLabel: {
    fontSize: 14,
    color: "#6e6e6e",
    marginBottom: 5,
  },
  genericInput: {
    height: 300,
  },
  dropdownSpacing: {
    marginBottom: 20,
  },
  icon: {
    position: "absolute",
    right: 10,
    top: "50%",
    transform: [{ translateY: -12 }],
    zIndex: 1,
  },

  policyValue: {
    fontSize: 18,
    fontWeight: "bold",
  },
  policyLabel: {
    fontSize: 14,
  },
  addonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  addonLabel: {
    fontSize: 16,
    fontWeight: "bold",
  },
  addonValue: {
    fontSize: 16,
  },
  nomineeDetailsContainer: {
    backgroundColor: "#f0f0f0",
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  nomineeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  nomineeLabel: {
    fontSize: 14,
  },
  nomineeValue: {
    fontSize: 14,
    fontWeight: "bold",
  },
  contactDetailsContainer: {
    backgroundColor: "#f0f0f0",
    padding: 16,
    borderRadius: 8,
  },
  contactItem: {
    marginBottom: 8,
  },
  contactLabel: {
    fontSize: 14,
  },
  contactValue: {
    fontSize: 14,
    fontWeight: "bold",
  },
  continueButton: {
    backgroundColor: "#e53935",
    padding: 12,
    borderRadius: 4,
    alignItems: "center",
    marginTop: 16,
  },
  continueButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  continueBtnContainer: {
    borderRadius: moderateScale(68),
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(42),
    width: "full",
    position: "fixed",
    // shadowColor: "#5680B3",
    shadowOffset: { width: scale(2), height: verticalScale(2) },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    // elevation: 2,
  },
  fixedButtonsContainer: {
    backgroundColor: "#fff",
  },
  btnText: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    lineHeight: verticalScale(17.6),
  },
});

export default styles;
