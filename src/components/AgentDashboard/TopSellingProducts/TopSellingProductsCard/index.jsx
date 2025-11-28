import { TouchableOpacity, View } from "react-native";
import { styles } from "./style";
import { LinearGradient } from "expo-linear-gradient";
import { Text } from "react-native";

export default function TopSellingProductsCard({
  icon,
  planName,
  price,
  keyFeatures,
  checkedIcon,
  tips,
  forward,
  tipsMessage,
}) {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.cardContent}>
        <View style={styles.headingContainer}>
          <View style={styles.icon}>{icon}</View>
          <Text style={styles.planName}>{planName}</Text>
        </View>

        <View style={styles.benefitsContainer}>
          {keyFeatures.map((feature, index) => (
            <View key={index} style={styles.benefitItem}>
              <View>{checkedIcon}</View>
              <View style={styles.coverageText}>
                <Text style={styles.keyFeatureText}>{feature}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Keep LinearGradient at the bottom */}
      {/* <LinearGradient
        colors={["#FFDC63", "#FFF4CE"]}
        start={{ x: 0.2, y: 0.4 }}
        end={{ x: 0.4, y: 1 }}
        style={styles.tipsContainer}
      >
        <View style={styles.tipsIcon}>{tips}</View>
        <Text style={styles.tipsText}>{tipsMessage}</Text>
        <TouchableOpacity style={styles.forward}>{forward}</TouchableOpacity>
      </LinearGradient> */}
    </View>
  );
}
