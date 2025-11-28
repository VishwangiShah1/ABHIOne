import {
  View,
  Text,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import React from "react";
import SingleProgressBar from "./SingleProgressBar";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";

export default function FormProgressHeader({
  renderButton,
  currentBar,
  totalBars,
  currentBarHeader,
}) {
  const screenWidth = Dimensions.get("window").width - scale(16);

  const progressBarWidth = screenWidth / totalBars - scale(10);

  return (
    <View style={{ gap: verticalScale(8) }}>
      {/* Header Section */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Header Title */}
        <Text
          style={{
            fontSize: moderateScale(14),
            fontWeight: "600",
            lineHeight: verticalScale(16.8),
            color: "#0A6A34",
          }}
        >
          {currentBarHeader}
        </Text>

        {/* Optional Button */}
        {renderButton && (
          <TouchableOpacity
            onPress={renderButton.onPress}
            style={[
              {
                flexDirection: "row",
                alignItems: "center",
                gap: scale(4), // Space between text and icon
              },
              renderButton.style, // Additional custom styles
            ]}
          >
            <Text
              style={{
                fontSize: moderateScale(14),
                lineHeight: verticalScale(16.8),
                color: "#C7222A",
                fontWeight: "600",
              }}
            >
              {renderButton.label}
            </Text>
            {renderButton.icon && renderButton.icon}
          </TouchableOpacity>
        )}
      </View>

      {/* Progress Bars */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          gap: scale(4),
          width: "100%",
        }}
      >
        {Array.from({ length: totalBars }).map((_, index) => (
          <React.Fragment key={index}>
            <SingleProgressBar
              index={index}
              width={progressBarWidth}
              currentBarIdx={currentBar}
            />
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}
