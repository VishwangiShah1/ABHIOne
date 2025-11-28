import { useIsFocused, useNavigation } from "@react-navigation/native";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import React, { useEffect, useState } from "react";
import { FlatList, Platform, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";
import {
  AgentCodeState,
  filteredCartItemsVar,
} from "../../../../apollo/GlobalState";
import FILTER_ICON from "../../../assets/AllQuotes/Filter.svg";
import FilterBottomSheet from "../../../components/Filter/FilterBottomSheet";
import QuickFilter from "../../../components/Filter/QuickFilter";
import SearchBar from "../../../components/Filter/SearchBar";
import TwoColumnMultiSelect from "../../../components/Filter/TwoColumnMultiSelect";
import Loader from "../../../components/Loader";
import Pagination from "../../../components/Pagination/Pagination";
import DateInput from "../../../components/TextInputUIs/DateInput";
import { scale, verticalScale } from "../../../res/scaling-utils";
import NoData from "../../Leads/MyLeads/NoDataComponent";
import {
  downloadProposalPdf,
  fetchProductList,
  getQuoteList,
} from "../ProposalsAPI";
import QuotesCard from "./QuotesCard";
import { styles } from "./style";
import GenericButton from "../../../components/ButtonsUIs/GenericButton";
import { use } from "react";
import NoDataFoundPage from "../../../components/noDataFound/NoDataFoundPage";

export default function QuotesList({ setIsDownloading }) {
  const [isLoading, setIsLoading] = useState(true);
  const [quotesData, setQuotesData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [quoteListPayload, setQuoteListPayload] = useState({
    agentCode: AgentCodeState(),
    name: "",
    productVarientName: "",
    proposalNumber: "",
    startDate: null,
    endDate: null,
    pageNumber: 1,
    pageSize: 10,
    mobileNumber: "",
    filterType: "all",
    quoteId: "",
  });
  const isFocused = useIsFocused();
  const [searchState, setSearchState] = useState({
    selectedType: "",
    isDropdownVisible: false,
    searchValue: "",
  });
  const [openFilter, setOpenFilter] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [appliedFilterCount, setAppliedFilterCount] = useState(0);
  const [productNameFilter, setProductNameFilter] = useState("");
  const navigation = useNavigation();
  const [errors, setErrors] = useState({});

  const [productList, setProductList] = useState([]);

  useEffect(() => {
    const fetchProductLists = async () => {
      const payload = { agentCode: AgentCodeState() };
      const data = await fetchProductList(payload);

      const transformedData = data?.map((item) => ({
        label: item.productName,
        value: item.productName,
      }));

      setProductList(transformedData);
    };

    fetchProductLists();
  }, []);

  const handleSearch = (value) => {
    const searchKeyMapping = {
      "Mobile Number": "mobileNumber",
      "Proposer Name": "name",
      "Proposal Number": "proposalNumber",
      "Quote ID": "quoteId",
    };

    if (
      Object.values(errors).some((error) => error && error.trim() !== "") &&
      value !== "Clear"
    ) {
      Toast.show({
        position: "bottom",
        type: "error",
        text1: "Invalid Search Input",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
      return;
    }

    const keyToUpdate = searchKeyMapping[searchState.selectedType];

    if (keyToUpdate) {
      setQuoteListPayload((prevPayload) => {
        // Reset all search type states keys to empty strings
        const resetPayload = Object.keys(searchKeyMapping).reduce(
          (acc, key) => {
            const mappedKey = searchKeyMapping[key];
            acc[mappedKey] = "";
            return acc;
          },
          {}
        );

        return {
          ...prevPayload,
          ...resetPayload,
          ...(value !== "Clear" && { [keyToUpdate]: searchState.searchValue }),
          pageNumber: 1,
        };
      });
      setErrors({});
    }
  };

  const handleFilterChange = (filterType) => {
    setQuoteListPayload((prev) => ({
      ...prev,
      filterType,
      pageNumber: 1,
    }));
  };

  const handlePageChange = (page) => {
    setQuoteListPayload((prev) => ({
      ...prev,
      pageNumber: page,
    }));
  };

  const handleMainFilterChange = () => {
    let count = totalFilterApplied();
    setQuoteListPayload((prev) => ({
      ...prev,
      endDate,
      startDate,
      productVarientName: productNameFilter,
      pageNumber: 1,
    }));
    setAppliedFilterCount(count);
    setOpenFilter(!openFilter);
  };

  const handleClearMainFilterChange = () => {
    setStartDate(null);
    setEndDate(null);
    setSelectedFilters("");
    setProductNameFilter("");
    setAppliedFilterCount(0);
    setQuoteListPayload((prev) => ({
      ...prev,
      endDate: null,
      startDate: null,
      requestType: "",
      productVarientName: "",
      pageNumber: 1,
    }));
    setOpenFilter(!openFilter);
  };

  const handleCloseMainFilter = () => {
    if (appliedFilterCount === 0) {
      setStartDate(null);
      setEndDate(null);
      setSelectedFilters("");
    }
    setOpenFilter(false);
  };

  const totalFilterApplied = () => {
    let count = 0;
    if (selectedFilters) {
      count += selectedFilters.split(",").filter(Boolean).length;
    }
    if (productNameFilter) {
      count += productNameFilter.split(",").filter(Boolean).length;
    }
    if (startDate) count++;
    if (endDate) count++;

    return count;
  };

  const fetchQuotes = async () => {
    setIsLoading(true);
    try {
      const Proposals = await getQuoteList(quoteListPayload);

      // setQuotesData(Proposals || []);
      setQuotesData([]);

      filteredCartItemsVar(Proposals?.cartList || []);

      const totalRecordsCount = (() => {
        if (!Proposals || typeof Proposals !== "object") return 0;

        if (
          Proposals.hasOwnProperty("totalRecords") &&
          quoteListPayload?.filterType === "all"
        ) {
          return Proposals.totalRecords || 0;
        }
        if (
          Proposals.hasOwnProperty("createdInLessThan30DaysCount") &&
          quoteListPayload?.filterType === "<30DaysCreated"
        ) {
          return Proposals.createdInLessThan30DaysCount || 0;
        }
        if (
          Proposals.hasOwnProperty("createdIn30To60DaysCount") &&
          quoteListPayload?.filterType === "30-60DaysCreated"
        ) {
          return Proposals.createdIn30To60DaysCount || 0;
        }
        if (
          Proposals.hasOwnProperty("createdIn60To90DaysCount") &&
          quoteListPayload?.filterType === "60-90DaysCreated"
        ) {
          return Proposals.createdIn60To90DaysCount || 0;
        }

        return 0;
      })();

      // setTotalRecords(totalRecordsCount);
      setTotalRecords(0);
    } catch (error) {
      console.error("Error fetching Proposals:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      fetchQuotes();
    }
  }, [isFocused, quoteListPayload]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchQuotes();
    } catch (error) {
      console.error("Error during refresh:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const QuotesQuickFilters = [
    {
      label: "All",
      count: quotesData?.totalRecords || 0,
      value: "all",
    },
    {
      label: "< 30 Days",
      count: quotesData?.createdInLessThan30DaysCount || 0,
      value: "<30DaysCreated",
    },
    {
      label: " 30-60 days",
      count: quotesData?.createdIn30To60DaysCount || 0,
      value: "30-60DaysCreated",
    },
    {
      label: "60-90 days",
      count: quotesData?.createdIn60To90DaysCount || 0,
      value: "60-90DaysCreated",
    },
  ];

  const searchQuotesType = [
    "Mobile Number",
    "Proposer Name",
    "Proposal Number",
    "Quote ID",
  ];

  const validationRules = {
    "Mobile Number": {
      regex: /^[6-9][0-9]{9}$/,
      keyboardType: "phone-pad",
      maxLength: 10,
    },
    "Proposer Name": {
      regex: /^\s*[a-zA-Z]+(\s+[a-zA-Z]+)*\s{0,100}$/,
      keyboardType: "default",
      maxLength: 50,
    },
    "Proposal Number": {
      regex: /^[A-Z0-9/\s]*$/,
      keyboardType: "default",
      maxLength: 20,
    },
    "Quote ID": {
      regex: /^[A-Z0-9/\s]*$/,
      keyboardType: "default",
      maxLength: 20,
    },
  };

  useEffect(() => {
    if (!isFocused) {
      setQuotesData([]);
      setTotalRecords(0);
      setQuoteListPayload({
        agentCode: AgentCodeState(),
        name: "",
        productVarientName: "",
        proposalNumber: "",
        startDate: null,
        endDate: null,
        pageNumber: 1,
        pageSize: 10,
        mobileNumber: "",
        filterType: "all",
        quoteId: "",
      });
      setSearchState({
        selectedType: "",
        isDropdownVisible: false,
        searchValue: "",
      });
      setStartDate(null);
      setEndDate(null);
      setSelectedFilters("");
      setProductNameFilter("");
      setAppliedFilterCount(0);
      setOpenFilter(false);
    }
  }, [isFocused]);

  const handleDownload = async (proposalNumber) => {
    const payload = {
      proposalID: proposalNumber,
      generationType: "",
      isDownload: "",
      isProposal: false,
    };

    try {
      setIsDownloading(true);
      const response = await downloadProposalPdf(payload);

      if (response) {
        const base64Data = JSON.parse(JSON.parse(response.data)).byteArray;

        if (!base64Data) {
          throw new Error("Base64 data is invalid or missing");
        }

        const filename = `${proposalNumber}.pdf`;
        const uri = `${FileSystem.documentDirectory}${filename}`;

        await FileSystem.writeAsStringAsync(uri, base64Data, {
          encoding: FileSystem.EncodingType.Base64,
        });
        setIsDownloading(false);

        console.log("Proposal saved to temporary path:", uri);

        if (Platform.OS === "android") {
          const permissions =
            await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

          if (permissions.granted) {
            const directoryUri = permissions.directoryUri;
            await FileSystem.StorageAccessFramework.createFileAsync(
              directoryUri,
              filename,
              "application/pdf"
            )
              .then(async (fileUri) => {
                await FileSystem.writeAsStringAsync(fileUri, base64Data, {
                  encoding: FileSystem.EncodingType.Base64,
                });

                console.log("File saved to storage:", fileUri);

                Toast.show({
                  type: "success",
                  position: "bottom",
                  text1: "File saved successfully!",
                  text2: `Saved at ${fileUri}`,
                  visibilityTime: 3000,
                  bottomOffset: 120,
                  swipeable: false,
                });
              })
              .catch((error) => {
                console.error("Error while saving file:", error);
                throw new Error("Failed to save file to storage.");
              });
          } else {
            console.warn("Permission denied. Sharing file instead.");

            await Sharing.shareAsync(uri);
          }
        } else {
          await Sharing.shareAsync(uri);
        }
      } else {
        setIsDownloading(false);
        throw new Error(response?.message || "Failed to download proposal.");
      }
    } catch (error) {
      setIsDownloading(false);
      console.error("Error while downloading:", error.message);

      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Download failed!",
        text2: error.message || "An unexpected error occurred.",
        visibilityTime: 3000,
        bottomOffset: 120,
        swipeable: false,
      });
    }
  };

  const renderQuotesCard = ({ item }) => {
    const redirectProposalJourney = () => {
      // filteredCartItemsVar([item]); Way to resume journey from quote list, if getform is not updated by backend
      navigation.navigate("ProposalJourney", {
        partnerId: item?.partnerId,
        productId: item?.productId,
        formId: item?.formId,
        proposalNumber: item?.proposalNum,
        isLead: false,
        currentFormSequence: item?.currentFormSequence,
        leadId: "",
      });
    };

    return (
      <QuotesCard
        QuotesData={item}
        handleDownload={() => {
          handleDownload(item?.proposalNum);
        }}
        redirectProposalJourney={redirectProposalJourney}
      />
    );
  };

  return (
    <View style={{ flex: 1, gap: verticalScale(10) }}>
      <View
        style={{
          height: verticalScale(43),
          zIndex: 99,
          flexDirection: "row",
          gap: scale(10),
        }}
      >
        <SearchBar
          searchTypes={searchQuotesType}
          searchState={searchState}
          setSearchState={setSearchState}
          onSearch={handleSearch}
          setErrors={setErrors}
          validationRules={validationRules}
        />
        <View
          style={{
            gap: scale(10),
            flexDirection: "row",
            justifyContent: "flex-end",
          }}
        >
          <TouchableOpacity
            style={styles.icon1}
            onPress={() => setOpenFilter(!openFilter)}
          >
            <View style={styles.iconWithBadge}>
              <FILTER_ICON height={verticalScale(20)} width={scale(20)} />
              {appliedFilterCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{appliedFilterCount}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
          <FilterBottomSheet
            openModal={openFilter}
            setOpenModal={setOpenFilter}
            handleApply={handleMainFilterChange}
            handleClear={handleClearMainFilterChange}
            handleClose={handleCloseMainFilter}
            fotterComponent={
              <View style={styles.footerContainer}>
                <View style={{ flex: 1 }}>
                  <GenericButton
                    title={"Clear"}
                    onPress={handleClearMainFilterChange}
                    mainContainerStyle={styles.buttonContainer}
                    backgroundColor="#E6E6E6"
                    textColor="#C7222A"
                    paddingVertical={"none"}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <GenericButton
                    title={"Apply"}
                    mainContainerStyle={styles.buttonContainer}
                    onPress={handleMainFilterChange}
                    paddingVertical={"none"}
                  />
                </View>
              </View>
            }
          >
            <View style={{ gap: verticalScale(12) }}>
              <Text style={styles.filterSubHeaderText}>Date Range</Text>
              <View style={styles.dateContainer}>
                <View style={styles.calenderContainer}>
                  <DateInput
                    placeholder="Start Date"
                    value={startDate}
                    onChangeText={(date) => setStartDate(date)}
                    selectedDate={startDate}
                    filter={true}
                    maximumDate={endDate}
                  />
                </View>
                <View style={styles.calenderContainer}>
                  <DateInput
                    placeholder="End Date"
                    value={endDate}
                    onChangeText={(date) => setEndDate(date)}
                    selectedDate={endDate}
                    filter={true}
                    minimumDate={startDate}
                  />
                </View>
              </View>
            </View>
            <View style={{ gap: verticalScale(12) }}>
              <Text style={styles.filterSubHeaderText}>Products</Text>
              <TwoColumnMultiSelect
                data={productList}
                selectedValues={productNameFilter}
                onSelect={setProductNameFilter}
              />
            </View>
          </FilterBottomSheet>
        </View>
      </View>
      {errors[searchState?.selectedType] ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            {errors[searchState?.selectedType]}
          </Text>
        </View>
      ) : null}
      <QuickFilter
        onFilterChange={handleFilterChange}
        selectedFilter={quoteListPayload.filterType}
        filters={QuotesQuickFilters}
      />
      <View style={{ flex: 1 }}>
        {/* {isLoading ? (
          <Loader loading={true} text={"Loading Quotes..."} />
        ) : quotesData?.cartList?.length == 0 ? (
          <NoData />
        ) : (
          <FlatList
            data={quotesData?.cartList}
            ItemSeparatorComponent={() => (
              <View style={{ height: verticalScale(10) }} />
            )}
            keyExtractor={(item) => item?.policyNumber?.toString()}
            renderItem={renderQuotesCard}
            refreshing={refreshing}
            onRefresh={onRefresh}
            contentContainerStyle={{
              paddingBottom: verticalScale(10),
            }}
            showsVerticalScrollIndicator={false}
          />
        )} */}
        {isLoading ? (
          <Loader loading={true} text={"Loading Quotes..."} />
        ) : (
          <NoDataFoundPage />
        )}
      </View>
      {totalRecords > 0 && (
        <View style={{ paddingBottom: verticalScale(10) }}>
          <Pagination
            currentPage={quoteListPayload.pageNumber}
            totalPages={Math.ceil(totalRecords / 10)}
            onPageChange={handlePageChange}
          />
        </View>
      )}
    </View>
  );
}
