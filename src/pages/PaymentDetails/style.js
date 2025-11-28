import { StyleSheet } from 'react-native';
import {
  moderateScale,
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
    padding: 16,
  },
  safeAreaView: {
    flex: 1,
    paddingTop: spacingVerticalScale.space_14,
    marginHorizontal: spacingScale.m3,
  },
  scrollContent: {
    paddingBottom: verticalScale(20),
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(16),
  },
  dropdown: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  containerStyle: {
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 0.5,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  itemContainer: {
    borderRadius: 20,
  },
  paymentLabel: {
    fontSize: moderateScale(16),
    fontWeight: 'bold',
    color: '#111827',
  },
  paymentEdit: {
    fontSize: moderateScale(14),
    color: '#EF4444',
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  progressBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(12),
    marginBottom: verticalScale(16),
  },
  progressStep: {
    flex: 1,
    height: verticalScale(4),
    backgroundColor: '#D1D5DB',
    marginHorizontal: moderateScale(2),
    borderRadius: verticalScale(2),
  },
  progressActive: {
    backgroundColor: '#10B981',
  },
  card: {
    backgroundColor: '#F9FAFB',
    borderRadius: moderateScale(8),
    padding: moderateScale(16),
    marginBottom: verticalScale(16),
  },
  cardTitle: {
    fontSize: moderateScale(16),
    fontWeight: '500',
    color: '#111827',
    marginTop: 16
  },
  contactContainer: {
    backgroundColor: '#F9FAFB',
    paddingVertical: 15,
    paddingHorizontal: 5,
    borderRadius: 8,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: verticalScale(10),
    marginHorizontal: 16
  },
  iconCircleRed: {
    backgroundColor: '#EF4444',
    padding: 6,
    borderRadius: 50, 
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf:"center"
  },
  contactLabel: {
    fontSize: moderateScale(13),
    color: '#6B7280',
  },
  contactValue: {
    fontSize: moderateScale(14),
    color: '#111827',
    fontWeight: '600'
  },
  iconCircleGreen: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf:"center"
  },
  iconCircleWhite: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#000',
  },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FBFBFB',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf:"center"
  },
  resendLink: {
    backgroundColor: '#FBFBFB',
    width: 'auto', 
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 8,
    opacity: 1, 
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  resendLinkText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  contactAdd: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: '#2E2E2E',
  },
  detailCardReducedWidth: {
    backgroundColor: '#E9E9E9',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    width: '90%', 
    alignSelf: 'center', 
  },
  paymentText: {
    fontSize: 16,
    fontWeight:"500",
    color: '#374151',
    flex: 1,
    marginLeft: 10,
    lineHeight: 20,
  },
  iconTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 12, 
    borderRightWidth: 12, 
    borderBottomWidth: 18,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#F7A500', 
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderBottomLeftRadius: 6, 
    borderBottomRightRadius: 6,
    position: 'relative',
    borderRadius: 4,
  },
  exclamationMark: {
    position: 'absolute',
    top: 4, 
    left: '50%',
    transform: [{ translateX: -3 }],
    fontSize: 12,
    color: '#FFFFFF', 
    fontWeight: 'bold',
  },
  sendLinkButton: {
    backgroundColor: '#EF4444',
    borderRadius: moderateScale(6),
    paddingVertical: verticalScale(12),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(8),
  },
  detailCard: {
    backgroundColor: '#E9E9E9',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailsCard: {
    backgroundColor: '#E9E9E9',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 10
  },
  contentWrapper: {
    position: 'relative',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginBottom: 10,
    marginRight: 10, 
    
  },
  sendLinkText: {
    fontSize: moderateScale(14),
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  orText: {
    textAlign: 'center',
    marginVertical: verticalScale(12),
    color: '#6B7280',
    fontSize: moderateScale(14),
  },

  lableText: {
    textAlign: 'left',
    marginVertical: verticalScale(12),
    color: '#000000',
    fontSize: moderateScale(16),
    fontWeight: 500
  },
  paymentOnlineContainer: {
    backgroundColor: '#F3F4F6',
    borderRadius: moderateScale(6),
    padding: moderateScale(16),
  },
  paymentOnlineLabel: {
    fontSize: moderateScale(14),
    marginBottom: verticalScale(8),
    color: '#6B7280',
  },
  fixedButtonsContainer: {
    paddingVertical: moderateScale(10),
    backgroundColor: "#fff",
  },
  continueBtnContainer: {
    marginBottom: moderateScale(10),
  },
});

export default styles;
