import { Text, View } from "react-native";
import { styles } from "./styles";

export default function PremiumDetailComponent({
  proposalNum,
  selectedPremium,
  productName,
}) {
  return (
    <View style={styles.outerContainer}>
      <View style={styles.rowContainer}>
        <View style={styles.leftContainer}>
          <View style={styles.iconWithText}>
            {/* <ACTIVONE_ICON /> */}
            <View>
              {/* <Text style={styles.productNameText} numberOfLines={2}>
                {productName}
              </Text> */}
              <Text style={styles.proposalText}>Proposal No.</Text>
              <Text style={styles.proposalNumText}>{proposalNum}</Text>
            </View>
          </View>
        </View>

        <View style={styles.rightContainer}>
          <Text style={styles.premiumText}>Total Premium/ incl tax</Text>
          <Text style={styles.totalPremium}>₹{selectedPremium}</Text>
        </View>
      </View>
    </View>
  );
}
