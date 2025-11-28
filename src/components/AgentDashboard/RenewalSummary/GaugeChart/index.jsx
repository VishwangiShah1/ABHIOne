import React from "react";
import { View, Text } from "react-native";
import Svg, { Path } from "react-native-svg";
import { styles } from "./style";

const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
  const angleInRadians = (angleInDegrees * Math.PI) / 180.0;

  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians), // '+' for SVG Y axis direction
  };
};

const describeArc = (x, y, radius, startAngle, endAngle) => {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);

  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    "M",
    start.x,
    start.y,
    "A",
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
  ].join(" ");
};
const GaugeChart = ({ percentageData }) => {
  const percentage = percentageData;
  const size = 200;
  const strokeWidth = 25;

  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const startAngle = -180;
  const endAngle = startAngle + (percentage / 100) * 180;

  const backgroundPath = describeArc(center, center, radius, -180, 0);
  const progressPath = describeArc(
    center,
    center,
    radius,
    startAngle,
    endAngle
  );

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Total Persistency</Text>
        <Text style={styles.titleText}>{percentage}%</Text>
      </View>
      <Svg width={size} height={size / 2}>
        <Path
          d={backgroundPath}
          stroke="#F2F4F7"
          strokeWidth={strokeWidth}
          fill="none"
          // strokeLinecap="round"
        />
        <Path
          d={progressPath}
          stroke="#4CAF50"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
      </Svg>
      <Text style={styles.percentageText}>{percentage}%</Text>
    </View>
  );
};

export default GaugeChart;
