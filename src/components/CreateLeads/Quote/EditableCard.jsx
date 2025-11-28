import { de } from "date-fns/locale";
import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import EditIcon from "react-native-vector-icons/MaterialIcons";
import { styles } from "./editableCard.styles";

const images = {
  Self: require("../../../assets/Self.png"),
  Spouse: require("../../../assets/Spouse.png"),
};

const EditableCard = ({
  frontImage = images.Self,
  backImage = images.Spouse,
  title,
  description,
  onEdit,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <View style={styles.frontImageContainer}>
          <Image
            source={frontImage}
            style={styles.frontImage}
            resizeMode="contain"
          />
        </View>
        <View style={styles.backImageContainer}>
          <Image
            source={backImage}
            style={styles.backImage}
            resizeMode="contain"
          />
        </View>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.description} numberOfLines={1} ellipsizeMode="tail">
          {/* {description?.length > 39
            ? description.substring(0, 39) + "..."
            : description} */}
          {description}
        </Text>
      </View>

      <TouchableOpacity style={styles.editButton} onPress={onEdit}>
        <EditIcon name="edit" size={24} color="#C7222A" />
      </TouchableOpacity>
    </View>
  );
};

export default EditableCard;
