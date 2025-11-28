import React from "react";
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    StyleSheet,
    TouchableWithoutFeedback,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur"; // Importing Expo Blur for background blur effect

const PaymentDetailsPopup = ({ isVisible, onClose }) => {
    const menuItems = [
        { title: "Proposer details", checked: true },
        { title: "Insured member details", checked: true },
        { title: "Bank details", checked: true },
    ];

    return (
        <Modal
            transparent={true}
            visible={isVisible}
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <BlurView intensity={50} style={styles.blurBackground}>
                        <TouchableWithoutFeedback>
                            <View style={styles.popupContainer}>
                                <View style={styles.header}>
                                    <Text style={styles.headerText}>Edit previous details</Text>
                                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                        <Text style={styles.closeButtonText}>
                                            Close <Text style={styles.x}>X</Text>
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                {menuItems.map((item, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        style={[
                                            styles.menuItem,
                                            index !== menuItems.length - 1 &&
                                                styles.menuItemBorder,
                                        ]}
                                    >
                                        <Text style={styles.menuItemText}>
                                            {item.title}
                                            <MaterialIcons
                                                name="edit"
                                                size={14}
                                                color="#144DB8"
                                            />
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </TouchableWithoutFeedback>
                    </BlurView>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.2)",
    },
    popupContainer: {
        backgroundColor: "white",
        padding: 12,
        borderRadius: 16,
        shadowColor: "#000",
        width: 340,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        marginTop: 92, // Push it down from the top
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#E5E7EB",
    },
    blurBackground: {
        flex: 1,
        alignItems: "center",
    },
    headerText: {
        fontSize: 16,
        fontWeight: "500",
        color: "#111827",
    },
    closeButton: {
        flexDirection: "row",
        alignItems: "center",
    },
    closeButtonText: {
        fontSize: 14,
        color: "#EF4444",
    },
    x: {
        marginLeft: 4,
        fontWeight: "500",
    },
    menuItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 14,
    },
    menuItemBorder: {
        borderBottomWidth: 1,
        borderBottomColor: "#E5E7EB",
    },
    menuItemText: {
        fontSize: 14,
        color: "#144DB8",
    },
    checkmark: {
        color: "#3B82F6",
        fontSize: 16,
    },
});

export default PaymentDetailsPopup;
