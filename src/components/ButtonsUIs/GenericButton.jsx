import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";
import Loader from "../Loader";

export default function GenericButton({
  title,
  onPress,
  backgroundColor = "#C7222A",
  textColor = "#ffffff",
  mainContainerStyle = null,
  textStyles,
  disabled = false,
  disabledBackgroundColor,
  paddingVertical,
  SVG,
  Comparetitle,
  isLoading = false,
}) {
  return (
    <View style={{ paddingVertical: paddingVertical === "none" ? 0 : 10 }}>
      <TouchableOpacity
        style={[
          styles.mainContainer,
          {
            backgroundColor: disabled
              ? disabledBackgroundColor
              : backgroundColor,
          },
          mainContainerStyle,
        ]}
        onPress={onPress}
        disabled={disabled}
      >
        <View
          style={[
            styles.loader,
            { paddingVertical: isLoading ? verticalScale(9) : null },
          ]}
        >
          {isLoading ? (
            <Loader loading={isLoading} loaderColorWhite={true} />
          ) : (
            title && (
              <Text style={[styles.text, textStyles, { color: textColor }]}>
                {title}
              </Text>
            )
          )}
        </View>

        {Comparetitle && (
          <Text style={[styles.Comparetext, textStyles, { color: textColor }]}>
            {Comparetitle}
          </Text>
        )}
        {SVG && <View>{SVG}</View>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    borderRadius: moderateScale(60),
    justifyContent: "space-between",
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(32),
    // marginVertical: 10,
  },
  text: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    lineHeight: verticalScale(19.2),
    textAlign: "center",
  },
  Comparetext: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    lineHeight: verticalScale(15.4),
    textAlign: "center",
  },
  loader: {
    justifyContent: "center",
    alignItems: "center",
  },
});
