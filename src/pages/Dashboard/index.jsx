import { StatusBar } from "expo-status-bar";
import React, { useEffect, useRef, useState } from "react";

import {
  ScrollView,
  View,
  InteractionManager,
  RefreshControl,
  Text,
  TextInput,
  Keyboard,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { verticalScale } from "react-native-size-matters";
import {
  AgentCodeState,
  AgentPortabilityAndCategoryDetails,
} from "../../../apollo/GlobalState";
import BusinessOverview from "../../components/AgentDashboard/BusinessOverview";
import DashboardHeader from "../../components/AgentDashboard/DashboardHeader";
import DhaAndPortfolio from "../../components/AgentDashboard/DhaAndPortfolio";
import ImportantTasks from "../../components/AgentDashboard/ImportantTasks";
import LatestFromAbhi from "../../components/AgentDashboard/LatestFromAbhi";
import PerformanceOverview from "../../components/AgentDashboard/PerformanceOverview";
import RenewalSummary from "../../components/AgentDashboard/RenewalSummary";
import TopSellingProducts from "../../components/AgentDashboard/TopSellingProducts";
import {
  fetchDueRenewals,
  fetchPersistencyPercentage,
  fetchTopSellingProduct,
  fetchWidgetData,
  getAgentCategoryDetails,
} from "./DashboardAPI/api";
import MAGNIFY_ICON from "../../assets/Search/magnify_icon.svg";
import { styles } from "./style";
import OverlayLoading from "../../components/DashboardOverlayloading";
import { useRoute } from "@react-navigation/native";
import { TouchableOpacity } from "react-native";
import TeamView from "../../components/AgentDashboard/TeamView";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";
import { moderateScale } from "../../res/scaling-utils";
import GenericButton from "../../components/ButtonsUIs/GenericButton";

export default function DashBoardScreen() {
  const route = useRoute();
  const { teamList } = route?.params ?? {};

  // console.log("teamList data from validate otp-->", teamList);

  const [myPerformanceData, setMyPerformanceData] = useState([]);
  const [businessSummaryData, setBusinessSummaryData] = useState([]);
  const [businessSummaryClaimData, setBusinessSummaryClaimData] = useState([]);
  const [businessSymmaryCustomer, setBusinessSymmaryCustomer] = useState([]);
  const [dhaAndHrPortfolio, setDhaAndHrPortfolio] = useState([]);
  const [dropdownSelections, setDropdownSelections] = useState({
    performanceTimeFarame: "Quarterly",
    businessTimeFrame: "Last7Days",
  });
  const [topSellingProductsData, setTopSellingProductsData] = useState([]);
  const [persistencyPercentageData, setPersistencyPercentageData] = useState(
    []
  );
  const [dueRenewalsData, setDueRenewalsData] = useState([]);
  const [importantTaskData, setImportantTaskData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [openTeamViewModal, setOpenTeamViewModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [initialAgentCode, setInitialAgentCode] = useState("");
  const inputRef = useRef();

  const getWidgetData = async () => {
    const payload = {
      WidgetName: "Performance",
      FilterType: dropdownSelections?.performanceTimeFarame,
      AgentCode: AgentCodeState(),
    };
    setIsLoading(true);
    try {
      const data = await fetchWidgetData(payload);
      setMyPerformanceData(data);
    } catch (error) {
      console.error("Error fetching widget data:", error.message);
    } finally {
      setIsLoading(false);
    }
  };
  const getWidgetDataBusiness = async () => {
    const payload = {
      WidgetName: "Business",
      FilterType: dropdownSelections.businessTimeFrame,
      AgentCode: AgentCodeState(),
    };
    setIsLoading(true);
    try {
      const data = await fetchWidgetData(payload);
      setBusinessSummaryData(data);
    } catch (error) {
      console.error("Error fetching widget data:", error.message);
    } finally {
      setIsLoading(false);
    }
  };
  const getWidgetDataBusinessCalims = async () => {
    const payload = {
      WidgetName: "Servicing",
      FilterType: "",
      AgentCode: AgentCodeState(),
    };
    try {
      setIsLoading(true);
      const data = await fetchWidgetData(payload);
      setBusinessSummaryClaimData(data);
    } catch (error) {
      console.error("Error fetching widget data:", error.message);
    } finally {
      setIsLoading(false);
    }
  };
  const getWidgetDataBusinessCustomer = async () => {
    const payload = {
      WidgetName: "Customer",
      FilterType: "",
      AgentCode: AgentCodeState(),
    };
    try {
      setIsLoading(true);
      const data = await fetchWidgetData(payload);
      setBusinessSymmaryCustomer(data);
    } catch (error) {
      console.error("Error fetching widget data:", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getTopSellingProducts = async () => {
    try {
      const data = await fetchTopSellingProduct();
      setTopSellingProductsData(data.slice(0, 2));
    } catch (error) {
      console.error("Error fetching top selling products:", error.message);
    }
  };

  const getDhaAndHrPortfolio = async () => {
    const payload = {
      WidgetName: "Wellness",
      FilterType: "",
      AgentCode: AgentCodeState(),
    };
    try {
      const data = await fetchWidgetData(payload);
      setDhaAndHrPortfolio(data);
    } catch (error) {
      console.error("Error fetching widget data:", error.message);
    }
  };

  const getDueRenewals = async () => {
    const payload = {
      WidgetName: "Renewal",
      FilterType: "",
      AgentCode: AgentCodeState(),
    };
    try {
      const data = await fetchWidgetData(payload);
      setDueRenewalsData(data);
    } catch (error) {
      console.error("Error fetching due renewals:", error.message);
    }
  };

  const getPersistencyPercentage = async () => {
    const payload = {
      WidgetName: "Persistency",
      FilterType: "",
      AgentCode: AgentCodeState(),
    };
    try {
      const data = await fetchWidgetData(payload);
      setPersistencyPercentageData(data);
    } catch (error) {
      console.error("Error fetching due renewals:", error.message);
    }
  };

  const getImportantTask = async () => {
    const payload = {
      WidgetName: "QuickAction",
      FilterType: "",
      AgentCode: AgentCodeState(),
    };
    try {
      const data = await fetchWidgetData(payload);
      setImportantTaskData(data);
    } catch (error) {
      console.error("Error fetching widget data:", error.message);
    }
  };

  useEffect(() => {
    getWidgetData();
  }, [dropdownSelections.performanceTimeFarame]);

  useEffect(() => {
    getWidgetDataBusiness();
    getWidgetDataBusinessCalims();
    getWidgetDataBusinessCustomer();
  }, [dropdownSelections.businessTimeFrame]);

  useEffect(() => {
    getTopSellingProducts();
    getDhaAndHrPortfolio();
    getDueRenewals();
    getPersistencyPercentage();
    getImportantTask();
  }, []);

  useEffect(() => {
    const getAgentPortabilityAndCategoryDetails = async () => {
      const payload = { agentCode: AgentCodeState() };
      try {
        const data = await getAgentCategoryDetails(payload);
        AgentPortabilityAndCategoryDetails(data);
      } catch (error) {
        console.error(
          "Error fetching agent portability and category details:",
          error.message
        );
      }
    };

    if (AgentCodeState()) {
      getAgentPortabilityAndCategoryDetails();
    }
  }, [AgentCodeState()]);

  const handleRefresh = async () => {
    setRefreshing(true);
    setIsLoading(false);
    setDhaAndHrPortfolio([]);

    setTopSellingProductsData([]);
    setPersistencyPercentageData([]);
    setDueRenewalsData([]);
    setImportantTaskData([]);
    setDropdownSelections({
      performanceTimeFarame: "Quarterly",
      businessTimeFrame: "Last7Days",
    });
    setTimeout(async () => {
      try {
        await Promise.all([
          getWidgetDataBusinessCalims(),
          getWidgetDataBusinessCustomer(),
          getTopSellingProducts(),
          getDhaAndHrPortfolio(),
          getDueRenewals(),
          getPersistencyPercentage(),
          getImportantTask(),
        ]);
      } catch (error) {
        console.error("Error refreshing:", error.message);
      } finally {
        setRefreshing(false);
      }
    }, 500);
  };

  const handleTeamViewPress = () => {
    setOpenTeamViewModal(true);
  };
  useEffect(() => {
    const initialCode = AgentCodeState();
    setInitialAgentCode(initialCode);
  }, []);

  const handleClear = () => {
    AgentCodeState(initialAgentCode);
    setSearchQuery("");
    Keyboard.dismiss();
    setOpenTeamViewModal(false);
  };

  useEffect(() => {
    getWidgetData();
    getWidgetDataBusiness();
    getWidgetDataBusinessCalims();
    getWidgetDataBusinessCustomer();
    getTopSellingProducts();
    getDhaAndHrPortfolio();
    getDueRenewals();
    getPersistencyPercentage();
    getImportantTask();
  }, [AgentCodeState()]);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <StatusBar style="dark" backgroundColor="#f0f0f0" />

      <ScrollView
        contentContainerStyle={{
          gap: verticalScale(20),
          paddingBottom: verticalScale(20),
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            size={"default"}
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={["#c7222a"]}
            tintColor={["#c7222a"]}
          />
        }
      >
        <DashboardHeader />

        <View
          style={{
            position: "relative",
            gap: verticalScale(16),
            marginTop: verticalScale(-15),
          }}
        >
          <OverlayLoading
            isVisible={isLoading && !refreshing}
            message="Loading..."
          />

          <PerformanceOverview
            myPerformanceData={myPerformanceData}
            setDropdownSelections={setDropdownSelections}
            dropdownSelections={dropdownSelections}
            teamList={teamList}
            handleTeamViewPress={handleTeamViewPress}
          />
          <RenewalSummary
            persistencyPercentageData={persistencyPercentageData}
            dueRenewalsData={dueRenewalsData}
          />
          <BusinessOverview
            businessSummaryData={businessSummaryData}
            setDropdownSelections={setDropdownSelections}
            dropdownSelections={dropdownSelections}
            businessSummaryClaimData={businessSummaryClaimData}
            businessSymmaryCustomer={businessSymmaryCustomer}
          />
          <DhaAndPortfolio dhaAndHrPortfolio={dhaAndHrPortfolio} />
          <TopSellingProducts topSellingProductsData={topSellingProductsData} />
          <ImportantTasks importantTaskData={importantTaskData} />
          <LatestFromAbhi />
        </View>
      </ScrollView>
      <TeamView
        openModal={openTeamViewModal}
        setOpenModal={setOpenTeamViewModal}
        teamList={teamList}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        customStyle={{
          backgroundColor: "#fff",
          // borderTopLeftRadius: moderateScale(40),
          // borderTopRightRadius: moderateScale(40),
        }}
        headerComponent={
          <View style={styles.headerContainer}>
            <TouchableWithoutFeedback
              onPress={() => inputRef.current?.focus()}
              style={styles.searchContainer}
            >
              <MAGNIFY_ICON width={24} height={24} />
              <TextInput
                ref={inputRef}
                style={styles.searchInput}
                placeholder="Search..."
                value={searchQuery}
                onChangeText={(text) => setSearchQuery(text)}
                placeholderTextColor="#797979"
              />
            </TouchableWithoutFeedback>
          </View>
        }
        fotterComponent={
          <View style={styles.genericbtn}>
            <GenericButton title="Clear" onPress={handleClear} />
          </View>
        }
      />
    </SafeAreaView>
  );
}
