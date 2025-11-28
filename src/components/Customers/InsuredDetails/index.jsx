import { View, Text } from "react-native";
import React from "react";
import { styles } from "./style";
import NoData from "../../../pages/Leads/MyLeads/NoDataComponent";

export default function InsuredDetails({ insuredDetails }) {
  if (!insuredDetails || insuredDetails.length === 0) {
    return (
      <View style={{ flex: 1, padding: 16 }}>
        <NoData Height={110} />
      </View>
    );
  }
  return (
    <View style={styles.insuredDetailContainer}>
      {insuredDetails?.map((item, index) => (
        <View key={index} style={styles.outerContainer}>
          <View style={styles.detailContainer}>
            <View style={styles.childContainer}>
              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>First Name</Text>
                  <Text style={styles.subtitleText}>
                    {item.firstName || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Middle Name</Text>
                  <Text style={styles.subtitleText}>-</Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Last Name</Text>
                  <Text style={styles.subtitleText}>
                    {item.lastName || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Date Of Birth</Text>
                  <Text style={styles.subtitleText}>
                    {item.dateOfBirth?.split("T")[0] || "-"}
                  </Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Gender</Text>
                  <Text style={styles.subtitleText}>{item.gender || "-"}</Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Relation</Text>
                  <Text style={styles.subtitleText}>
                    {item.relation || "-"}
                  </Text>
                </View>
              </View>

              <View style={styles.child1}>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}>Member ID</Text>
                  <Text style={styles.subtitleText}>
                    {item.memberId || "-"}
                  </Text>
                </View>
                <View style={styles.descContainer}>
                  <Text style={styles.titleText}></Text>
                  <Text style={styles.subtitleText}></Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}
