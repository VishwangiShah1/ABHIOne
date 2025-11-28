import { StyleSheet } from 'react-native';
import {
  moderateScale,
  scale,
  verticalScale,
} from "../../res/scaling-utils";
import {
  spacingModerateScale,
  spacingScale,
  spacingVerticalScale,
} from "../../res/ScaledSheet";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  safeAreaView: {
    flex: 1,
    paddingTop: spacingVerticalScale.space_14,
    marginHorizontal: spacingScale.m3,
  },
  policySummaryContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  policyDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  policyValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  policyLabel: {
    fontSize: 14,
  },
  addonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  addonValue: {
    fontSize: 16,
  },
  nomineeDetailsContainer: {
    backgroundColor: '#f0f0f0',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  nomineeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  nomineeLabel: {
    fontSize: 14,
  },
  nomineeValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  contactDetailsContainer: {
    backgroundColor: '#f0f0f0',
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
    fontWeight: 'bold',
  },
  continueButton: {
    backgroundColor: '#e53935',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 16,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  continueBtnContainer: {
    borderRadius: moderateScale(68),
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(42),
    width: 'full',
    position: 'fixed',
    // shadowColor: "#5680B3",
    shadowOffset: { width: scale(2), height: verticalScale(2) },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    // elevation: 2,
  },
  fixedButtonsContainer: {
    paddingVertical: moderateScale(10),
    backgroundColor: "#fff",
  },
  btnText: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    lineHeight: verticalScale(17.6),
  },
});

export default styles;