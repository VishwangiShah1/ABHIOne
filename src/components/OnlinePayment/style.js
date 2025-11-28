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
    // padding: 16,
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
    fontSize: moderateScale(14),
    fontWeight: 'bold',
    marginBottom: verticalScale(16),
    color: '#111827',
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: verticalScale(12),
  },
  contactLabel: {
    fontSize: moderateScale(13),
    color: '#6B7280',
  },
  contactValue: {
    fontSize: moderateScale(13),
    color: '#111827',
    fontWeight: 'bold'
  },
  contactAdd: {
    fontSize: moderateScale(13),
    fontWeight: 'bold',
    color: '#2E2E2E',
  },
  sendLinkButton: {
    backgroundColor: '#EF4444',
    borderRadius: moderateScale(6),
    paddingVertical: verticalScale(12),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(8),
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
  TextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: '#F1F3F6',
    paddingHorizontal: 12,
    height: 48,
  },
  flexRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", 
  },
  icon: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{ translateY: -12 }],
    zIndex: 1,
  },
  inputContainer: {
    flex: 1,
    fontSize: 14,
    color: "#979CAE",
    marginRight: 8,
  },
  genericInput: {
    flex: 1,
    paddingRight: 30,
    fontSize: 16,
  },
});

export default styles;
