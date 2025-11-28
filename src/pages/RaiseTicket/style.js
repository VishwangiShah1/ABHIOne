import { StyleSheet } from 'react-native';
import {
    moderateScale,
    scale,
    verticalScale,
} from "../../res/scaling-utils";
import {
    spacingScale,
    spacingVerticalScale,
} from "../../res/ScaledSheet";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF'
    },
    safeAreaView: {
        flex: 1,
        paddingTop: spacingVerticalScale.space_14,
        marginHorizontal: spacingScale.m3,
    },
    mainContainer : {
        marginTop: 10,
        paddingBottom: 100,
    },
});

export default styles;
