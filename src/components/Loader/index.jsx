import React from "react";
import { View, ActivityIndicator, StyleSheet, Text } from "react-native";
import styles from "./style";

const Loader = ({ loading, text, loaderColorWhite = false }) => {
  if (!loading) return null;

  return (
    <View style={styles.container}>
      <ActivityIndicator
        size="small"
        color={loaderColorWhite ? "#fff" : "#C7222A"}
      />
      {text && <Text style={styles.text}>{text}</Text>}
    </View>
  );
};

export default Loader;
