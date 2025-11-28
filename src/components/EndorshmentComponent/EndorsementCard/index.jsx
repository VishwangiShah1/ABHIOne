import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";
import { styles } from "./style.js";
import { useNavigation } from "@react-navigation/native";
import RENEW_ICON from "../../../assets/BottomTab/icon_renew.svg";
import DOWNLOAD_ICON from "../../../assets/BottomTab/icon_download.svg";

export default function EndorsementsCard({ EndorsementData, handleDownload }) {
  const {
    caseId,
    status,
    memberName,
    productName,
    requestType,
    raisedOn,
    policyNumber,
    memberRelation,
    mobileNumber,
  } = EndorsementData;

  const navigation = useNavigation();

  const handleProductList = (caseId) => {
    navigation.navigate("EndorsementProduct", { caseId: caseId });
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";

    try {
      const cleanedDateString = dateString.replace("//", "/");

      const [datePart] = cleanedDateString.split(" ");
      const [day, month, year] = datePart.split("/");
      if (!day || !month || !year) throw new Error("Invalid date format");
      return `${month}-${day}-${year}`;
    } catch (error) {
      console.error("Error formatting date:", dateString, error);
      return "-";
    }
  };
  return (
    <View style={styles.mainContainer}>
      <View style={styles.titleAndIconContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.nameText}>{memberName || "N/A"}</Text>
          <Text style={styles.numberText}>{caseId || "N/A"}</Text>
        </View>
        <View style={styles.rowContainer}>
          <TouchableOpacity onPress={() => handleProductList(caseId)}>
            <View style={styles.icons}>
              <RENEW_ICON />
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDownload}>
            <View style={styles.icons}>
              <DOWNLOAD_ICON />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.detailContainer}>
        <View style={styles.childContainer}>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Policy No.</Text>
              <Text style={styles.subtitleText}>{policyNumber || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Product Name</Text>
              <Text style={styles.subtitleText}>{productName || "-"}</Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Member Name</Text>
              <Text style={styles.subtitleText}>{memberName || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              {/* <Text style={styles.titleText}>Member Relation</Text>
                <Text style={styles.subtitleText}>
                  {item.memberRelation || "-"}
                </Text> */}
              <Text style={styles.titleText}>Contact Info</Text>
              <Text style={styles.subtitleText}>{mobileNumber || "-"}</Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Raised Date</Text>
              <Text style={styles.subtitleText}>
                {raisedOn ? formatDate(raisedOn) : "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              {/* <Text style={styles.titleText}>Status</Text>
                <Text style={styles.subtitleText}>{item.status || "-"}</Text> */}
              <Text style={styles.titleText}>Request Type</Text>
              <Text style={styles.subtitleText}>{requestType || "-"}</Text>
            </View>
          </View>

          <View style={styles.child1}>
            <View style={styles.descContainer}>
              {/* <Text style={styles.titleText}>Request Type</Text>
                <Text style={styles.subtitleText}>
                  {item.requestType || "-"}
                </Text> */}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
