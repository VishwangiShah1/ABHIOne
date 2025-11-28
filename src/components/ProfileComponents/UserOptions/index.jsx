import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import styles from "./style";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Feather from "@expo/vector-icons/Feather";

const UserOptions = ({ openModal, setOpenModal }) => {
    return (
        <CommonBottomSheet props={{ openModal, setOpenModal }}>
            <View style={styles.outerContainer}>
                <TouchableOpacity style={styles.option}>
                    <AntDesign name="download" size={24} color="#767D93" />
                    <Text style={styles.optionText}>{"Download Policy Kit"}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.option}>
                <MaterialCommunityIcons name="contacts" size={24} color="#767D93" />
                    <Text style={styles.optionText}>{"Update Contact Details"}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.option}>
                <MaterialCommunityIcons name="email-variant" size={24} color="#767D93" />
                    <Text style={styles.optionText}>{"Share via email"}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.option}>
                <MaterialIcons name="sms" size={24} color="#767D93" />
                    <Text style={styles.optionText}>{"Share via SMS"}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.option}>
                <FontAwesome name="whatsapp" size={24} color="#767D93" />
                    <Text style={styles.optionText}>{"Share via Whatsapp"}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.option}>
                <Feather name="edit" size={24} color="#767D93" />          
                    <Text style={styles.optionText}>{"Edit Member Details"}</Text>
                </TouchableOpacity>
            </View>
        </CommonBottomSheet>
    );
};

export default UserOptions;
