import { useNavigation } from "@react-navigation/native";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { AgentCodeState } from "../../../apollo/GlobalState";
import GenericButton from "../../components/ButtonsUIs/GenericButton";
import Header from "../../components/Header/Header";
import Loader from "../../components/Loader";
import NoDataFoundPage from "../../components/noDataFound/NoDataFoundPage";
import { moderateScale } from "../../res/scaling-utils";
import {
  getCustomersBirthdays,
  sendBirthdayWishes,
  sendBirthdayWishesAll,
} from "../Dashboard/DashboardAPI/api";
import BirthdayReminderCard from "./BirthdayReminderCard";
import { styles } from "./style";

export default function BirthdayReminder({ route }) {
  const [isClicked, setIsClicked] = useState("Day View");
  const [filteredData, setFilteredData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const navigation = useNavigation();

  const { birthdayList } = route.params || {};

  const filterType = [
    { name: "Day View", value: "Day View" },
    { name: "Week View", value: "Week View" },
  ];

  const formatDateWithSuffix = (dateString) => {
    const date = moment(dateString, "MM-DD-YYYY");
    const day = date.date();
    const suffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";
    return `${day}${suffix} ${date.format("MMMM")}, ${moment().year()}`;
  };

  const groupAndFormatData = (data) => {
    const grouped = {};

    data.forEach((item) => {
      const key = moment(item.birthday, "MM-DD-YYYY").format("MM-DD");
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(item);
    });

    const finalList = [];
    Object.keys(grouped).forEach((key) => {
      const items = grouped[key];
      const fullDate = items[0].birthday;
      finalList.push({ type: "header", date: formatDateWithSuffix(fullDate) });
      items.forEach((item) => finalList.push({ type: "item", ...item }));
    });

    return finalList;
  };

  const filterBirthdays = () => {
    const today = moment();
    let upcomingDates = [];

    if (isClicked === "Week View") {
      for (let i = 0; i < 7; i++) {
        upcomingDates.push(moment().add(i, "days").format("MM-DD"));
      }
    } else {
      upcomingDates.push(today.format("MM-DD"));
    }

    const filtered = birthdayList?.filter((item) => {
      const itemDate = moment(item.birthday, "MM-DD-YYYY", true);
      if (!itemDate.isValid()) return false;

      const formattedDate = itemDate.format("MM-DD");
      return upcomingDates.includes(formattedDate);
    });

    const sorted = filtered.sort((a, b) => {
      const aDate = moment(a.birthday, "MM-DD-YYYY").format("MM-DD");
      const bDate = moment(b.birthday, "MM-DD-YYYY").format("MM-DD");
      return aDate.localeCompare(bDate);
    });

    const formatted = groupAndFormatData(sorted);
    setFilteredData(formatted);
  };

  useEffect(() => {
    const start = moment();
    const end = isClicked === "Week View" ? moment().add(6, "days") : moment();

    const payload = {
      agentCode: AgentCodeState(),
      startDate: start.format("YYYY-MM-DD"),
      endDate: end.format("YYYY-MM-DD"),
    };

    fetchBirthdayData(payload);
  }, [isClicked]);

  //   const onRefresh = () => {
  //     setIsRefreshing(true);
  //     setTimeout(() => {
  //       filterBirthdays();
  //       setIsRefreshing(false);
  //     }, 1000);
  //   };
  const onRefresh = async () => {
    setIsRefreshing(true);
    const start = moment();
    const end = isClicked === "Week View" ? moment().add(6, "days") : moment();

    const payload = {
      agentCode: AgentCodeState(),
      startDate: start.format("YYYY-MM-DD"),
      endDate: end.format("YYYY-MM-DD"),
    };

    await fetchBirthdayData(payload);
    setIsRefreshing(false);
  };

  const handleFilterClick = (filter) => {
    setIsClicked(filter);
  };

  useEffect(() => {
    return () => {
      setIsClicked("Day View");
      setFilteredData([]);
    };
  }, []);

  //   getCustomersBirthdays
  const fetchBirthdayData = async (payload) => {
    try {
      setIsLoading(true);
      const response = await getCustomersBirthdays(payload);

      if (response?.length > 0) {
        setFilteredData(groupAndFormatData(response));
      } else {
        setFilteredData([]);
      }
    } catch (error) {
      console.error("Error fetching birthday data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleIndividualShareWishes = async (person) => {
    const payload = {
      customerID: person?.customerID || "",
      fullName: person?.fullName || "",
      mobileNumber: person?.mobileNumber || "",
    };
    setIsLoading(true);
    try {
      const data = await sendBirthdayWishes(payload);
      Toast.show({
        type: "success",
        text1: `Wishes sent to ${person.fullName}`,
        position: "bottom",
        visibilityTime: 2000,
        bottomOffset: moderateScale(100),
      });
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Failed to share wishes",
        position: "bottom",
        visibilityTime: 2000,
        bottomOffset: moderateScale(100),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleShareWishesAll = async () => {
    const payload = filteredData
      .filter((item) => item.type === "item")
      .map((item) => ({
        customerID: item.customerID || "",
        fullName: item.fullName || "",
        mobileNumber: item.mobileNumber || "",
      }));
    setIsLoading(true);
    try {
      await sendBirthdayWishesAll(payload);
      Toast.show({
        type: "success",
        text1: "Wishes sent to all",
        position: "bottom",
        visibilityTime: 2000,
        bottomOffset: moderateScale(100),
      });
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Failed to share wishes to all",
        position: "bottom",
        visibilityTime: 2000,
        bottomOffset: moderateScale(100),
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeAreaView}>
      {/* <OverlayLoading
        isVisible={isLoading && !isRefreshing}
        message="Loading..."
      /> */}
      <View style={{ flex: 1 }}>
        <Header
          title={"Birthday Reminders"}
          onPress={() => navigation.goBack()}
        />

        <View style={styles.outerFilterContainer}>
          {filterType.map((filter) => (
            <TouchableOpacity
              key={filter.value}
              onPress={() => handleFilterClick(filter.value)}
              style={[
                styles.filterContainer,
                isClicked === filter.value && styles.activeFilterContainer,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  isClicked === filter.value && styles.activeFilterText,
                ]}
              >
                {filter.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {isLoading ? (
          <Loader loading={isLoading} text="Loading..." />
        ) : (
          <FlatList
            data={filteredData}
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) =>
              item.type === "header"
                ? `header-${index}`
                : `${item.customerID}-${index}`
            }
            renderItem={({ item }) =>
              item.type === "header" ? (
                <Text style={styles.dateHeader}>{item.date}</Text>
              ) : (
                <BirthdayReminderCard
                  name={item.fullName}
                  handlepressShareWishes={() =>
                    handleIndividualShareWishes(item)
                  }
                />
              )
            }
            contentContainerStyle={{
              paddingBottom: moderateScale(100),
              gap: moderateScale(12),
              paddingTop: moderateScale(8),
              flexGrow: 1,
            }}
            ListEmptyComponent={
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <NoDataFoundPage />
              </View>
            }
          />
        )}
      </View>

      <View style={{ marginVertical: 12 }}>
        <GenericButton
          title={"Send All"}
          onPress={handleShareWishesAll}
          disabled={filteredData?.length === 0}
          disabledBackgroundColor="#767D93"
        />
      </View>
    </SafeAreaView>
  );
}
