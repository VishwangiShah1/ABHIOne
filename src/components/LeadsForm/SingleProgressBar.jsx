import { View, Text } from "react-native";
import React from "react";
import { moderateScale, verticalScale } from "../../res/scaling-utils";

export default function SingleProgressBar({
  item,
  width,
  currentBarIdx,
  index,
}) {
  return (
    <View
      style={{
        backgroundColor: index <= currentBarIdx ? "#0A6A34" : "#8DCDA9",
        height: verticalScale(4),
        flex: 1,
        width: width,
        borderRadius: moderateScale(4),
      }}
    />
  );
}
