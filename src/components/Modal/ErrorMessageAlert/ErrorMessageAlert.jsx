import React from "react";
import { Modal, SafeAreaView, TouchableWithoutFeedback } from "react-native";
import { View,Text,Image } from "react-native";
import { styles } from "./style";
import BULB from "../../../assets/icon_lightbulb.svg";

const ErrorMessageAlert = ({visible, onClose, messageError}) => {
    return (
        
        <Modal
          animationType="fade"
          transparent={true}
          visible={visible}
          onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose} style={{flex: 1, borderWidth: 2, borderColor: 'red'}}>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
                <View style={styles.titleBackground}>
                    <BULB style={{ width: 10, height: 10 }}/>
                    <Text style={styles.title}>Warning</Text>
                </View>
              
              <Text style={styles.message}>{messageError}</Text>
            </View>
          </View></TouchableWithoutFeedback>
        </Modal>
      );
};

export default ErrorMessageAlert;