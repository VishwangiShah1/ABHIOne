import { View, Text, StyleSheet } from "react-native";
import React from "react";
import NO_DATA_FOUND from "../../assets/Errors/empty-document.svg";
import NO_UPDATE from "../../assets/Errors/no-update.svg";
import NO_CONNECTION from "../../assets/Errors/no-connection.svg";
import NO_WIFI from "../../assets/Errors/no-wifi.svg";
import { moderateScale, verticalScale } from "../../res/scaling-utils";

export default function ErrorScreen({ errorType }) {
  const logoMapper = [
    {
      logoId: "NO_DATA_FOUND",
      logo: <NO_DATA_FOUND width="100%" height="100%" />,
      defaultHeader: "No such data found",
      defaultSubHeader:
        "The data you are trying to find does not exist. Please check back later.",
    },
    {
      logoId: "NO_UPDATE",
      logo: <NO_UPDATE width="100%" height="100%" />,
      defaultHeader: "Update required!",
      defaultSubHeader:
        "Please install the latest version for optimal performance.",
    },
    {
      logoId: "NO_CONNECTION",
      logo: <NO_CONNECTION width="100%" height="100%" />,
      defaultHeader: "Server connection lost!",
      defaultSubHeader:
        "Our servers are currently experiencing issues. Please try again later.",
    },
    {
      logoId: "NO_WIFI",
      logo: <NO_WIFI width="100%" height="100%" />,
      defaultHeader: "Connection lost!",
      defaultSubHeader:
        "It seems that you are not connected to internet. Please check your internet connection and try again.",
    },
  ];

  const errorData = logoMapper.find((item) => item.logoId === errorType);

  if (!errorData) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Unknown error</Text>
        <Text style={styles.subHeader}>Something went wrong.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>{errorData.logo}</View>
      <Text style={styles.header}>{errorData.defaultHeader}</Text>
      <Text style={styles.subHeader}>{errorData.defaultSubHeader}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logoContainer: {
    height: moderateScale(196),
    width: moderateScale(196),
    marginBottom: verticalScale(40),
  },
  header: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    marginBottom: verticalScale(20),
    textAlign: "center",
    color: "#404040",
  },
  subHeader: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    textAlign: "center",
    color: "#767D93",
  },
});
