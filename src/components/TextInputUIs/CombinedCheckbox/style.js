import { StyleSheet, Text, View } from 'react-native'
import { moderateScale, scale, verticalScale } from '../../../res/scaling-utils'
import { fontWeight } from '../../../res/theme/fonts'

export const styles = StyleSheet.create({
    btnContainer: {
        // flex: 1,
        borderRadius: moderateScale(12),
        paddingVertical: verticalScale(2.5),
        paddingHorizontal: scale(10),
    },
    btnText: {
        fontSize: moderateScale(10),
        fontWeight: "500",
        lineHeight: verticalScale(24),
    },
    checkboxContentContainer: { 
        flex: 1, 
        flexDirection: "row", 
        gap: scale(8), 
        justifyContent: "space-between",
        alignItems: "center"
    },
    checkboxTitle: {
        flex: 2,
        fontSize: moderateScale(13),
        fontWeight: fontWeight.weight500,
        paddingHorizontal: 10,
    },
})