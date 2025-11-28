import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderWithouIcon from "../../../components/Header/HeaderWithouIcon";
import Proposals from "..";
import QuotesList from "../QuotesList";
import { styles } from "./style";
import OverlayLoadingComponent from "../../../components/OverlayLoadingComponent";

export default function ProposalsQuotesToggle({ route }) {
  // const status = route?.params?.status || "";
  // const filteredTimeFrame = route?.params?.filteredTimeFrame || "";
  const DashboardSearchValue = route?.params?.searchValue;

  const [localStatus, setLocalStatus] = useState("");
  const [localFilteredTimeFrame, setLocalFilteredTimeFrame] = useState("");

  useEffect(() => {
    setLocalStatus(route?.params?.status || "");
    setLocalFilteredTimeFrame(route?.params?.filteredTimeFrame || "");
  }, [route?.params]);

  const [activeComponent, setActiveComponent] = useState("Proposals");
  const [isDownloading, setIsDownloading] = useState(false);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <OverlayLoadingComponent isVisible={isDownloading} />
      <View style={styles.headerContainer}>
        <HeaderWithouIcon
          title={"My Proposals"}
          // rightButton={
          //   <View style={{ flexDirection: "row", gap: 5 }}>
          //     <TouchableOpacity
          //       style={[
          //         styles.proposalbtn,
          //         activeComponent === "Proposals" && styles.activeButton,
          //       ]}
          //       onPress={() => setActiveComponent("Proposals")}
          //     >
          //       <View style={styles.NewRequestview}>
          //         <Text
          //           style={[
          //             styles.newRequestText,
          //             activeComponent === "Proposals" && styles.activeText,
          //           ]}
          //         >
          //           Proposals
          //         </Text>
          //       </View>
          //     </TouchableOpacity>

          //     <TouchableOpacity
          //       style={[
          //         styles.proposalbtn,
          //         activeComponent === "Quotes" && styles.activeButton,
          //       ]}
          //       onPress={() => setActiveComponent("Quotes")}
          //     >
          //       <View style={styles.NewRequestview}>
          //         <Text
          //           style={[
          //             styles.newRequestText,
          //             activeComponent === "Quotes" && styles.activeText,
          //           ]}
          //         >
          //           Quotes
          //         </Text>
          //       </View>
          //     </TouchableOpacity>
          //   </View>
          // }
        />
      </View>

      <View style={{ flex: 1 }}>
        <Proposals
          setIsDownloading={setIsDownloading}
          status={localStatus}
          filteredTimeFrame={localFilteredTimeFrame}
          DashboardSearchValue={DashboardSearchValue}
          setLocalStatus={setLocalStatus}
          setLocalFilteredTimeFrame={setLocalFilteredTimeFrame}
        />
        {/* {activeComponent === "Proposals" && (
          <Proposals
            setIsDownloading={setIsDownloading}
            status={localStatus}
            filteredTimeFrame={localFilteredTimeFrame}
            DashboardSearchValue={DashboardSearchValue}
            setLocalStatus={setLocalStatus}
            setLocalFilteredTimeFrame={setLocalFilteredTimeFrame}
          />
        )}
        {activeComponent === "Quotes" && (
          <QuotesList setIsDownloading={setIsDownloading} />
        )} */}
      </View>
    </SafeAreaView>
  );
}
