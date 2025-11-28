import { React } from 'react';
import { View} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './style';
import { KeyboardAvoidingView } from 'react-native';
import Ticket from '../../components/Ticket';
import { Platform } from "react-native";
import {
    moderateScale, scale
} from "../../res/scaling-utils";
import { ScrollView} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Header from '../../components/Header/Header';

const RaiseTicket = () => {

    const navigation = useNavigation();

    const handleBackNavigation = () => {
        navigation.goBack();
    };

    return (
        <KeyboardAvoidingView style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}>
            <View style={{  flex: 1 }}>
                <SafeAreaView style={styles.safeAreaView}>
                    <Header title={"Raise a Ticket"} onPress={handleBackNavigation} />
                    <View style={{ gap: moderateScale(10) }}>
                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{
                                paddingLeft: scale(2),
                            }}
                        >
                            <View style={styles.mainContainer}>
                                <Ticket />
                            </View>
                        </ScrollView>
                    </View>
                </SafeAreaView>
            </View>
        </KeyboardAvoidingView>
    );
};

export default RaiseTicket;
