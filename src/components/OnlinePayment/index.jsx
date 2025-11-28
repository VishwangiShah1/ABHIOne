import { useState, React } from 'react';
import { Text, TouchableOpacity, View, TextInput } from 'react-native';
import { KeyboardAvoidingView } from 'react-native';
import { Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import PaymentTypeModal from './../../components/TextInputUIs/PaymentTypeModal';
import styles from './style';
import GenericInput from "../../components/TextInputUIs/GenericInput";

const OnlinePayment = () => {
    const [openPaymentModal, setOpenPaymentModal] = useState(false);
    const [selectedPaymentType, setSelectedPaymentType] = useState(""); 

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}>
            <View style={styles.container}>
                <Text style={styles.cardTitle}>Make Payment Online</Text>
                <TouchableOpacity
                    style={styles.inputContainer}
                    onPress={() => setOpenPaymentModal(true)}>
                    <GenericInput
                        placeholder="Select payment type"
                        value={selectedPaymentType}
                        isEditable={false}
                        style={styles.genericInput}
                    />
                    <MaterialIcons name="arrow-drop-down" size={24} color="black" style={styles.icon} />
                </TouchableOpacity>

                {/* Payment Type Modal */}
                <PaymentTypeModal
                    openModal={openPaymentModal}
                    setOpenModal={setOpenPaymentModal}
                    isGoBackButton={true}
                    onPaymentTypeSelect={(type) => setSelectedPaymentType(type)}
                />
            </View>
        </KeyboardAvoidingView>
    );
};

export default OnlinePayment;
