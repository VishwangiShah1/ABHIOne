import { StyleSheet } from 'react-native';
import {
    moderateScale,
    verticalScale
} from "../../../res/scaling-utils";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        // padding: 10,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: verticalScale(16),
        marginHorizontal: verticalScale(16),
    },
    profilePhoto: {
        width: moderateScale(28),
        height: moderateScale(28),
        borderRadius: moderateScale(34),
        alignSelf: "center"
    },
    userInfo: {
        flex: 1,
        marginLeft: moderateScale(8),
    },
    name: {
        fontSize: moderateScale(16),
        fontWeight: "600",
        color: '#2E2E2E',
    },
    email: {
        fontSize: moderateScale(12),
        color: '#4C4C4C',
        fontWeight: '400'
    },
    editContainer: {
        height: 22,
        width: 22,
        backgroundColor: "#FFE2DF",
        borderRadius: 5,
        justifyContent: 'center'
    },
    icon: {
        left: 3
    },
    detailsContainer: {
        backgroundColor: '#FFFFFF',
        padding: moderateScale(16),
        borderRadius: moderateScale(12),
        marginBottom: verticalScale(16),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: verticalScale(8),
    },
    detailLabel: {
        fontSize: moderateScale(14),
        color: '#6B7280',
    },
    detailValue: {
        fontSize: moderateScale(14),
        color: '#1F2937',
    },
});

export default styles;
