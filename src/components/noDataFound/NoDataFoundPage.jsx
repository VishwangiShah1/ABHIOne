import { StyleSheet, Text, View } from "react-native";
import React from "react";

// icon
import NO_DATA_FOUND from "../../assets/Errors/empty-document.svg";
import { fontSize } from "../../res/theme/fonts";
import { moderateScale, verticalScale } from "../../res/scaling-utils";

const NoDataFoundPage = ({ isSearch = false }) => {
  return (
    <View style={styles.container}>
      <NO_DATA_FOUND />
      {!isSearch && (
        <View>
          <Text style={styles.text}>No data found</Text>
        </View>
      )}

      {isSearch && (
        <View style={styles.nodataFoundContainer}>
          <View>
            <Text style={styles.noDataFoundText}>No such data found</Text>
          </View>
          <View>
            <Text style={styles.desc}>
              The data you are trying to find does not exist. Please check back
              later.
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default NoDataFoundPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#979CAE",
    fontWeight: "400",
    fontSize: fontSize.font20,
  },
  nodataFoundContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: moderateScale(16),
    gap: verticalScale(16),
  },
  noDataFoundText: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#404040",
  },
  desc: { textAlign: "center", color: "#767D93", fontWeight: "600" },
});
