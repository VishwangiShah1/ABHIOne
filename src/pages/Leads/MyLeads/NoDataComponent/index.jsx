import { View, Text } from "react-native";
import React from "react";
import NODATA_ICON from "../../../../assets/Errors/empty-document.svg";

export default function NoData({ Height = 177 }) {
  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
      }}
    >
      <NODATA_ICON height={Height} />
    </View>
  );
}
