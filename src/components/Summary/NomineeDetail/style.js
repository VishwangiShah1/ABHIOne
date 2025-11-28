import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        // padding: 16,
    },
    heading: {
        fontSize: 16,
        fontWeight: '500',
        textAlign: 'left',
        marginBottom: 16,
        color: '#111827',
    },
    nomineeCard: {
        backgroundColor: '#F8F8F8',
        borderRadius: 8,
        padding: 14,
        marginBottom: 16,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    nomineeName: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 15.4,
        letterSpacing: -0.3,
        textAlign: 'left',
        color: '#111827',
    },
    proposerBadge: {
        width: 'auto',
        height: 19,
        paddingHorizontal: 8,
        gap: 8,
        borderRadius: 13,
        backgroundColor: '#F7A500',
        opacity: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    proposerText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '500',
    },
    infoGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between', // Spread the columns evenly
        marginBottom: 16,
    },
    infoColumn: {
        flex: 1,
    },
    infoRow: {
        marginBottom: 8,
    },
    label: {
        fontSize: 12,
        color: '#6B7280',
        marginBottom: 4,
        textAlign: 'left',
    },
    value: {
        color: '#111827',
        fontWeight: '500',
        fontSize: 14,
        color: '#111827',
        fontWeight: '500',
        marginBottom: 8,
    },
    discountBanner: {
        backgroundColor: '#ECFDF5',
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 6,
        marginTop: 8,
    },
    discountText: {
        color: '#059669',
        fontSize: 13,
        marginLeft: 8,
        fontWeight: '500',
    },
    termsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 2,
        borderColor: "#ccc",
        borderRadius: 4,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "transparent",
    },
    checkedCheckbox: {
        backgroundColor: "#C7222A",
        borderColor: "#C7222A",
    },
    iconParentContainer: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        position: 'relative',
    },
    iconStyle: {
        marginLeft: 0,
        marginRight: 'auto',
        transform: [{ rotate: '250deg' }],
        zIndex: 1,
    },
    iconText: {
        position: 'absolute',
        top: '30%',
        left: '15%',
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
        transform: [
            { rotate: '-45deg' },
        ],
        zIndex: 2,
    },
    termsText: {
        fontSize: 14,
        color: '#374151',
        fontWeight: 'bold'
    },
    termsLink: {
        color: '#2563EB',
        textDecorationLine: 'underline',
    },
});

export default styles;
