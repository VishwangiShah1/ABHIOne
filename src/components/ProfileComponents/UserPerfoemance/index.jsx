import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import styles from "./style";
import { LinearGradient } from "expo-linear-gradient";
import { verticalScale } from "../../../res/scaling-utils";
import { gaEventClickName, gaEventName } from "../../../utils/stringConstants";
import { gaCustomEvent } from "../../../utils/commonFunctions";

export default function UserPerformance({
  agentPerformance,
  showCampaingPerformance,
}) {
  const [docType, setDocType] = useState("Monthly");
  const annualClubPerformance = agentPerformance?.annualClubPermormance;
  const campaignPerformance = agentPerformance?.campaignPermormance;

  const formatKey = (key) => {
    return key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase());
  };

  const renderKey = (key) => {
    if (key === "annualClubGWPWeightedAsOn") {
      return <Text style={styles.keyText}>{formatKey(key)} </Text>;
    } else {
      return <Text style={styles.keyText}>{formatKey(key)} :</Text>;
    }
  };

  useEffect(() => {
    gaCustomEvent(gaEventName.MyPerformanceTrackPerformance, {
      button_type: gaEventClickName.Button,
      option_selected: docType,
    });
  }, [docType]);

  if (
    (!annualClubPerformance && !campaignPerformance) ||
    (Object.keys(annualClubPerformance).length === 0 &&
      Object.keys(campaignPerformance).length === 0)
  ) {
    return (
      <ScrollView
        contentContainerStyle={{
          paddingBottom: verticalScale(60),
        }}
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ marginBottom: 16 }}>
          <LinearGradient
            colors={["rgba(244, 251, 255, 0)", "#DBB3F3"]}
            style={styles.gradientBackground}
            start={{ x: 0.3, y: 0.5 }}
            end={{ x: 1.0, y: 0.2 }}
          >
            <Text style={styles.title}>Annual Club Performance</Text>
            <View style={styles.row}>
              <Text style={styles.keyText}>Code :</Text>
              <Text style={[styles.valueText, { color: "#7c2279" }]}>N/A</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.keyText}>Name :</Text>
              <Text style={styles.valueText}>N/A</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.keyText}>Annual Club Status :</Text>
              <Text style={styles.valueText}>N/A</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.keyText}>
                Annual Club GWP (Weighted) as on :
              </Text>
              <Text style={styles.valueText}>N/A</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.keyText}>NOP Persistency % :</Text>
              <Text style={styles.valueText}>N/A</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.keyText}>Annual Club Status :</Text>
              <Text style={styles.valueText}>N/A</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.keyText}>Next Club :</Text>
              <Text style={styles.valueText}>N/A</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.keyText}>Shortfall for Next Level :</Text>
              <Text style={styles.valueText}>N/A</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.keyText}>Loss Ratio :</Text>
              <Text style={styles.valueText}>N/A</Text>
            </View>
          </LinearGradient>
        </View>
        {campaignPerformance && showCampaingPerformance && (
          <View>
            {campaignPerformance && (
              <LinearGradient
                colors={["rgba(244, 251, 255, 0)", "#DBB3F3"]}
                style={styles.gradientBackground}
                start={{ x: 0.2, y: 0.9 }}
                end={{ x: 1.0, y: 0.05 }}
              >
                <View style={styles.headingContainer}>
                  <View style={styles.textContainer}>
                    <Text style={styles.title}>Campaign Performance</Text>
                  </View>

                  <View style={styles.btnContainer}>
                    <TouchableOpacity
                      style={[
                        styles.btnBackground,
                        docType === "Monthly" && styles.activeBtn,
                      ]}
                      onPress={() => setDocType("Monthly")}
                    >
                      <Text
                        style={[
                          styles.btnText,
                          docType === "Monthly" && styles.activeText,
                        ]}
                      >
                        Monthly
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.btnBackground,
                        docType === "Quaterly" && styles.activeBtn,
                      ]}
                      onPress={() => setDocType("Quaterly")}
                    >
                      <Text
                        style={[
                          styles.btnText,
                          docType === "Quaterly" && styles.activeText,
                        ]}
                      >
                        Quarterly
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.row}>
                  <Text style={styles.keyText}>
                    GWP (Weighted) as on{" "}
                    {campaignPerformance?.[
                      docType === "Monthly"
                        ? "weightedAsOn"
                        : "quaterlyClubGWPDate"
                    ]
                      ? new Date(
                          campaignPerformance?.[
                            docType === "Monthly"
                              ? "weightedAsOn"
                              : "quaterlyClubGWPDate"
                          ]
                        ).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "2-digit",
                        })
                      : "N/A"}
                    :
                  </Text>
                  <Text style={styles.valueText}>
                    {campaignPerformance?.[
                      docType === "Monthly"
                        ? "monthlyClubGWP"
                        : "quaterlyClubGWP"
                    ] || "N/A"}
                  </Text>
                </View>

                <View style={styles.row}>
                  <Text style={styles.keyText}>Status:</Text>
                  <Text style={styles.valueText}>
                    {campaignPerformance?.[
                      docType === "Monthly" ? "monthlyClubStatus" : "status"
                    ] || "N/A"}
                  </Text>
                </View>

                <View style={styles.row}>
                  <Text style={styles.keyText}>Next Level:</Text>
                  <Text style={styles.valueText}>
                    {campaignPerformance?.[
                      docType === "Monthly" ? "nextLevel" : "quaterlyNextLevel"
                    ] || "N/A"}
                  </Text>
                </View>

                <View style={styles.row}>
                  <Text style={styles.keyText}>Shortfall For Next Level:</Text>
                  <Text style={styles.valueText}>
                    {campaignPerformance?.[
                      docType === "Monthly"
                        ? "shortallForNextLevel"
                        : "quaterlyShortForNextLevel"
                    ] || "N/A"}
                  </Text>
                </View>

                {docType === "Quaterly" && (
                  <>
                    <View style={styles.row}>
                      <Text style={styles.keyText}>RFB Business:</Text>
                      <Text style={styles.valueText}>
                        {campaignPerformance?.rfBbusiness || "N/A"}
                      </Text>
                    </View>
                    <View style={styles.row}>
                      <Text style={styles.keyText}>RFB Payout:</Text>
                      <Text style={styles.valueText}>
                        {campaignPerformance?.rfbPayout || "N/A"}
                      </Text>
                    </View>
                    <View style={styles.row}>
                      <Text style={styles.keyText}>RFB Next Level:</Text>
                      <Text style={styles.valueText}>
                        {campaignPerformance?.rfbNextlevel || "N/A"}
                      </Text>
                    </View>
                    <View style={styles.row}>
                      <Text style={styles.keyText}>Next Level Earning:</Text>
                      <Text style={styles.valueText}>
                        {campaignPerformance?.nextlevelearning || "N/A"}
                      </Text>
                    </View>
                    <View style={styles.row}>
                      <Text style={styles.keyText}>Loss Ratio:</Text>
                      <Text style={styles.valueText}>
                        {campaignPerformance?.lossRatio || "N/A"}
                      </Text>
                    </View>
                  </>
                )}
              </LinearGradient>
            )}
          </View>
        )}
      </ScrollView>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{
        paddingBottom: verticalScale(60),
      }}
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={false}
    >
      {annualClubPerformance && (
        <View style={{ marginBottom: 16 }}>
          <LinearGradient
            colors={["rgba(244, 251, 255, 0)", "#DBB3F3"]}
            style={styles.gradientBackground}
            start={{ x: 0.3, y: 0.5 }}
            end={{ x: 1.0, y: 0.2 }}
          >
            <Text style={styles.title}>Annual Club Performance</Text>
            {Object.entries(annualClubPerformance).map(([key, value]) => {
              if (key === "agentCode") {
                return (
                  <View key={key} style={styles.row}>
                    {renderKey(key)}
                    <Text style={[styles.valueText, { color: "#7c2279" }]}>
                      {value || "N/A"}
                    </Text>
                  </View>
                );
              }
              // Example where value is a numeric currency value
              if (key === "annualClubGWPWeightedAsOn" && value) {
                const formattedDate = new Date(value * 0).toLocaleDateString(
                  "en-GB",
                  {
                    day: "numeric",
                    month: "short",
                    year: "2-digit",
                  }
                );

                return (
                  <View key={key} style={styles.row}>
                    <Text style={styles.keyText}>
                      {annualClubPerformance.annualClubGWPFY} {renderKey(key)}(
                      {annualClubPerformance?.annualClubGWPWeightedAsOn}){" : "}
                    </Text>
                    <Text style={styles.valueText}>
                      {annualClubPerformance.annualClubGWP}
                    </Text>
                  </View>
                );
              }
              if (
                key === "annualClubStatus1" ||
                key === "annualClubStatusFY2" ||
                key === "annualClubGWPFY" ||
                key === "annualClubGWP"
              ) {
                return null;
              }
              if (key === "annualClubStatusFY1") {
                return (
                  <View key={key} style={styles.row}>
                    <Text style={styles.keyText}>
                      {annualClubPerformance.annualClubStatusFY1}{" "}
                      {renderKey(key)}
                    </Text>
                    <Text style={styles.valueText}>
                      {annualClubPerformance.annualClubStatus1 || "N/A"}
                    </Text>
                  </View>
                );
              }
              if (key === "annualClubStatus2") {
                return (
                  <View key={key} style={styles.row}>
                    <Text style={styles.keyText}>
                      {annualClubPerformance.annualClubStatusFY2}{" "}
                      {renderKey(key)}
                    </Text>
                    <Text style={styles.valueText}>
                      {annualClubPerformance.annualClubStatus2 || "N/A"}
                    </Text>
                  </View>
                );
              }

              return (
                <View key={key} style={styles.row}>
                  {renderKey(key)}
                  <Text style={styles.valueText}>{value || "N/A"}</Text>
                </View>
              );
            })}
          </LinearGradient>
        </View>
      )}

      {campaignPerformance && showCampaingPerformance && (
        <View>
          {campaignPerformance && (
            <LinearGradient
              colors={["rgba(244, 251, 255, 0)", "#DBB3F3"]}
              style={styles.gradientBackground}
              start={{ x: 0.2, y: 0.9 }}
              end={{ x: 1.0, y: 0.05 }}
            >
              <View style={styles.headingContainer}>
                <View style={styles.textContainer}>
                  <Text style={styles.title}>Campaign Performance</Text>
                </View>

                <View style={styles.btnContainer}>
                  <TouchableOpacity
                    style={[
                      styles.btnBackground,
                      docType === "Monthly" && styles.activeBtn,
                    ]}
                    onPress={() => setDocType("Monthly")}
                  >
                    <Text
                      style={[
                        styles.btnText,
                        docType === "Monthly" && styles.activeText,
                      ]}
                    >
                      Monthly
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.btnBackground,
                      docType === "Quaterly" && styles.activeBtn,
                    ]}
                    onPress={() => setDocType("Quaterly")}
                  >
                    <Text
                      style={[
                        styles.btnText,
                        docType === "Quaterly" && styles.activeText,
                      ]}
                    >
                      Quarterly
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.row}>
                <Text style={styles.keyText}>
                  GWP (Weighted) as on{" "}
                  {campaignPerformance?.[
                    docType === "Monthly"
                      ? "weightedAsOn"
                      : "quaterlyClubGWPDate"
                  ]
                    ? new Date(
                        campaignPerformance?.[
                          docType === "Monthly"
                            ? "weightedAsOn"
                            : "quaterlyClubGWPDate"
                        ]
                      ).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "2-digit",
                      })
                    : "N/A"}
                  :
                </Text>
                <Text style={styles.valueText}>
                  {campaignPerformance?.[
                    docType === "Monthly" ? "monthlyClubGWP" : "quaterlyClubGWP"
                  ] || "N/A"}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.keyText}>Status:</Text>
                <Text style={styles.valueText}>
                  {campaignPerformance?.[
                    docType === "Monthly" ? "monthlyClubStatus" : "status"
                  ] || "N/A"}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.keyText}>Next Level:</Text>
                <Text style={styles.valueText}>
                  {campaignPerformance?.[
                    docType === "Monthly" ? "nextLevel" : "quaterlyNextLevel"
                  ] || "N/A"}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.keyText}>Shortfall For Next Level:</Text>
                <Text style={styles.valueText}>
                  {campaignPerformance?.[
                    docType === "Monthly"
                      ? "shortallForNextLevel"
                      : "quaterlyShortForNextLevel"
                  ] || "N/A"}
                </Text>
              </View>

              {docType === "Quaterly" && (
                <>
                  <View style={styles.row}>
                    <Text style={styles.keyText}>RFB Business:</Text>
                    <Text style={styles.valueText}>
                      {campaignPerformance?.rfBbusiness || "N/A"}
                    </Text>
                  </View>
                  <View style={styles.row}>
                    <Text style={styles.keyText}>RFB Payout:</Text>
                    <Text style={styles.valueText}>
                      {campaignPerformance?.rfbPayout || "N/A"}
                    </Text>
                  </View>
                  <View style={styles.row}>
                    <Text style={styles.keyText}>RFB Next Level:</Text>
                    <Text style={styles.valueText}>
                      {campaignPerformance?.rfbNextlevel || "N/A"}
                    </Text>
                  </View>
                  <View style={styles.row}>
                    <Text style={styles.keyText}>Next Level Earning:</Text>
                    <Text style={styles.valueText}>
                      {campaignPerformance?.nextlevelearning || "N/A"}
                    </Text>
                  </View>
                  <View style={styles.row}>
                    <Text style={styles.keyText}>Loss Ratio:</Text>
                    <Text style={styles.valueText}>
                      {campaignPerformance?.lossRatio || "N/A"}
                    </Text>
                  </View>
                </>
              )}
            </LinearGradient>
          )}
        </View>
      )}
    </ScrollView>
  );
}
