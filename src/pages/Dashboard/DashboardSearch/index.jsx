import {
  View,
  Text,
  Image,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  FlatList,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./styles";
import { TouchableOpacity } from "react-native";
import searchIcon from "../../../assets/Dashboard/AbhiSearch.png";
import Header from "../../../components/Header/Header";
import { useNavigation } from "@react-navigation/native";
import { getSearchPolicyClaim } from "../DashboardAPI/api";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import SearchedCard from "./SearchedCard";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";
import Loader from "../../../components/Loader";
import NoDataFoundPage from "../../../components/noDataFound/NoDataFoundPage";

export default function DashboardSearch() {
  const [searchResult, setSearchResult] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const fetchSearchPolicyClaim = async () => {
    const payload = {
      agentCode: AgentCodeState(),
      searchValue: searchValue,
    };
    setLoading(true);
    try {
      const data = await getSearchPolicyClaim(payload);
      setSearchResult(data);
    } catch (error) {
      console.log("Error fetching searchData:", error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (searchValue?.length === 0) {
      setSearchResult(null);
    }
  }, [searchValue]);

  const renderCardComponent = ({ item }) => {
    return <SearchedCard item={item} handleNavigation={handleNavigation} />;
  };

  const handleNavigation = ({ searchSource, searchValue }) => {
    switch (searchSource) {
      case "Claim":
        navigation.navigate("ClaimsScreen", { searchValue: searchValue });
        break;
      case "Policy":
        navigation.navigate("CustomersScreen", { searchValue: searchValue });
        break;
      case "Lead":
        navigation.navigate("MyLeads", { searchValue: searchValue });
        break;
      case "Proposal":
        navigation.navigate("PurposalsScreen", { searchValue: searchValue });
        break;
      default:
        console.warn("Unknown search source:", searchSource);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.safeAreaView}>
        <Header title={"Search"} onPress={() => navigation.goBack()} />
        <TouchableOpacity style={{ height: verticalScale(56) }}>
          <View style={styles.searchContainer}>
            <Image source={searchIcon} style={styles.searchIcon} />
            <TextInput
              autoFocus={true}
              placeholder="Search your Leads,Claims No and More"
              style={styles.searchHere}
              onChangeText={(text) => setSearchValue(text)}
              onSubmitEditing={fetchSearchPolicyClaim}
            />
          </View>
        </TouchableOpacity>
        {loading ? (
          <Loader loading={true} text={"Loading ..."} />
        ) : searchResult?.length === 0 ? (
          <View style={{ flex: 1, marginBottom: verticalScale(50) }}>
            <NoDataFoundPage isSearch={true} />
          </View>
        ) : (
          <FlatList
            data={searchResult}
            renderItem={renderCardComponent}
            contentContainerStyle={{ gap: verticalScale(8) }}
          />
        )}
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}
