import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import React from "react";
import DropDownIcon from "../../../assets/Dashboard/dropdownIcon.svg";
import ACTIVEONEICON from "../../../assets/Dashboard/ActiveOneIcon.svg";
import ICON2 from "../../../assets/Dashboard/checkedIcon.svg";
import TIPS from "../../../assets/Dashboard/TipsIcon.svg";
import FORWARD_ICON from "../../../assets/Dashboard/forwardIcon.svg";
import RIGHTARROW from "../../../assets/Dashboard/red_rightArrow_icon";
import { styles } from "./style";
import TopSellingProductsCard from "./TopSellingProductsCard";
import { useNavigation } from "@react-navigation/native";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";
import { gaCustomEvent } from "../../../utils/commonFunctions";

export default function TopSellingProducts({ topSellingProductsData = [] }) {
  const navigation = useNavigation();

  const formatProducts = (products) => {
    if (!Array.isArray(products) || products.length === 0) return [];

    return products.map((product, index) => {
      let keyFeatures = [];

      try {
        keyFeatures = JSON.parse(product?.keyFeatures || "[]");
      } catch (error) {
        console.warn("Invalid keyFeatures JSON:", error);
        keyFeatures = [];
      }

      return {
        id: index.toString(),
        icon: <ACTIVEONEICON />,
        planName: product?.productName || "Unnamed Plan",
        price: "₹6,863*",
        keyFeatures,
        checkedIcon: <ICON2 />,
        tips: <TIPS />,
        forward: <FORWARD_ICON />,
        tipsMessage: "Show selling tips for me",
      };
    });
  };

  const formattedProducts = formatProducts(topSellingProductsData);

  return (
    <View style={styles.topsellingContainer}>
      <View style={styles.headingSection}>
        <Text style={styles.headingText}>Top Selling Product</Text>
        <TouchableOpacity
          onPress={() => {
            gaCustomEvent(gaEventName.ViewAllFromTopSellingProducts, {
              button_type: gaEventClickName.Button,
            });
            navigation.navigate("Product");
          }}
          style={styles.detailedMisSection}
        >
          <Text style={styles.detailedMisText}>View all</Text>
          <View style={styles.rightArrowbtn}>
            <RIGHTARROW />
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.dropdownAndCardContainer}>
        {/* <View style={styles.dropdownContainer}>
          <Text style={styles.dropdownText}>For Senior Citizens </Text>
          <TouchableOpacity style={styles.dropDwonIcon}>
            <DropDownIcon />
          </TouchableOpacity>
        </View> */}

        {formattedProducts.length > 0 ? (
          <FlatList
            data={formattedProducts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TopSellingProductsCard
                icon={item.icon}
                checkedIcon={item.checkedIcon}
                planName={item.planName}
                price={item.price}
                keyFeatures={item.keyFeatures}
                tips={item.tips}
                tipsMessage={item.tipsMessage}
                forward={item.forward}
              />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
          />
        ) : (
          <Text style={styles.noDataText}>
            No top selling products available.
          </Text>
        )}
      </View>
    </View>
  );
}
