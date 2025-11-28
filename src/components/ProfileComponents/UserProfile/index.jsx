import { React, useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from './style';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ProfileImage from '../../../assets/ProfileImage.png';
import ProfileOption from "../ProfileOption";
import UserOptions from '../UserOptions';

const UserProfile = () => {

    const [openModal, setOpenModal] = useState(false);
    const [openBottomSheet, setOpenBottomSheet] = useState(true);

    return (
        <View style={styles.header}>
            <View style={styles.profilePhoto}>
                <Image source={ProfileImage} />
            </View>
            <View style={styles.userInfo}>
                <Text style={styles.name}>Krishnan Chitralekha Swami</Text>
                <Text style={styles.email}>user@example.com</Text>
            </View>
            <TouchableOpacity style={styles.editContainer} onPress={() => setOpenModal(true)}>
                <Icon name="more-vert" style={styles.icon} size={16} color="#C7222A" />
            </TouchableOpacity>
            {openBottomSheet ?
                <ProfileOption openModal={openModal} setOpenModal={setOpenModal} /> :

                <UserOptions openModal={openModal} setOpenModal={setOpenModal} />
            }
        </View>
    );
};

export default UserProfile;
