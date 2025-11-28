import {
  useIsFocused,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import { debounce } from "lodash";
import { useEffect, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Header from "../../components/Header/Header";
import HeaderWithouIcon from "../../components/Header/HeaderWithouIcon";
import Loader from "../../components/Loader";
import Product from "../../components/Products";
import { verticalScale } from "../../res/scaling-utils";
import { fetchProposalNum } from "../../utils/apis/global/globalAPI";
import { fetchProductList, fetchProductsDetails } from "./ProductAPI";
import { styles } from "./style";

// imports for download pdf
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import { Platform } from "react-native";
import Toast from "react-native-toast-message";
import NoDataFoundPage from "../../components/noDataFound/NoDataFoundPage";
import OverlayLoadingComponent from "../../components/OverlayLoadingComponent";
import { gaCustomEvent } from "../../utils/commonFunctions";
import { gaEventClickName, gaEventName } from "../../utils/stringConstants";

export default function ProductList() {
  const isFocused = useIsFocused();

  const [quoteData, setQuoteData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [compareData, setCompareData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [overlayLoading, setOverlayLoading] = useState(false);
  const [loadMssg, setLoadMssg] = useState("Loading Products...");

  const [isLongPressed, setIsLongPressed] = useState(false);

  const navigation = useNavigation();
  const route = useRoute();
  const partnerId = route?.params?.partnerId;
  const productId = route?.params?.productId;
  const formId = route?.params?.formId;
  const proposalNumber = route?.params?.proposalNumber;
  const isLead = route?.params?.isLead || false;
  const currentFormSequence = parseInt(route?.params?.currentFormSequence);
  const leadId = route?.params?.leadId;
  const sourcePage = route?.params?.sourcePage;

  // useEffect(() => {
  //   if (isLead && isFocused) {
  //     console.log(
  //       "Navigationg params",
  //       partnerId,
  //       productId,
  //       formId,
  //       proposalNumber,
  //       isLead,
  //       currentFormSequence,
  //       leadId,
  //       sourcePage
  //     );
  //   }
  // }, [isLead, isFocused]);

  useEffect(() => {
    if (selectedProducts.length === 0) {
      setIsLongPressed(false);
    }
  }, [selectedProducts]);

  useEffect(() => {
    if (!isLongPressed) {
      setSelectedProducts([]);
      setCompareData([]);
    }
  }, [isLongPressed]);

  useEffect(() => {
    setSelectedProducts([]);
    setCompareData([]);
    setIsLongPressed(false);

    const getProductList = async () => {
      try {
        setIsLoading(true);
        const data = await fetchProductList();
        setQuoteData(data || []);
      } catch (error) {
        console.log("Error fetching product list:", error.message);
      } finally {
        setIsLoading(false);
      }
    };

    isFocused && getProductList();
  }, [isFocused]);

  const debouncedSearch = debounce((query) => {
    const trimmedQuery = query.trim();

    if (trimmedQuery === "") {
      setFilteredData(quoteData);
    } else {
      setFilteredData(
        quoteData.filter((product) =>
          product.productName.toLowerCase().includes(trimmedQuery.toLowerCase())
        )
      );
    }
  }, 300);

  useEffect(() => {
    debouncedSearch(searchQuery);
    return () => debouncedSearch.cancel();
  }, [searchQuery, quoteData]);

  const handleAddToCompare = async (productId) => {
    if (selectedProducts.includes(productId)) {
      setSelectedProducts((prev) => prev.filter((id) => id !== productId));
      setCompareData((prevData) =>
        prevData.filter((item) => item.productId !== productId)
      );
    } else if (selectedProducts.length < 2) {
      setSelectedProducts((prev) => [...prev, productId]);

      try {
        setOverlayLoading(true);
        const productData = await fetchProductsDetails(productId);
        setCompareData((prevData) => [...prevData, productData]);
      } catch (error) {
        console.log("Error fetching product details:", error.message);
      } finally {
        setOverlayLoading(false);
      }
    }
  };

  const handleComparebtn = () => {
    navigation.navigate("ComparePlans", {
      compareData,
      resetState: () => {
        setSelectedProducts([]);
        setCompareData([]);
      },
      formId: isLead ? formId : "1",
      isLead: isLead,
      currentFormSequence: isLead ? currentFormSequence : 0,
      leadId: isLead ? leadId : "",
    });
  };

  const handleBuyNow = async (partnerId, productId) => {
    gaCustomEvent(gaEventName.ProductsBuyNowClick, {
      button_type: gaEventClickName.Button,
      partner_id: partnerId,
      product_id: productId,
    });
    try {
      setIsLoading(true);
      const proposalNumber = await fetchProposalNum();
      // console.log(
      //   "parms for navigations",
      //   partnerId,
      //   productId,
      //   formId,
      //   proposalNumber,
      //   isLead,
      //   currentFormSequence,
      //   leadId,
      //   sourcePage
      // );
      navigation.navigate("ProposalJourney", {
        productId: productId,
        formId: isLead ? formId : "1",
        proposalNumber: proposalNumber,
        isLead: isLead,
        currentFormSequence: isLead ? currentFormSequence : 0,
        leadId: isLead ? leadId : "",
        sourcePage: sourcePage,
      });
      // console.log("proposalnumber---==<> ", proposalNumber);
    } catch (error) {
      console.log("Error fetching proposal number:", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewDetails = (item) => {
    gaCustomEvent(gaEventName.ProductsViewDetailsClick, {
      button_type: gaEventClickName.Button,
      partner_id: item?.partnerId,
      product_id: item?.productId,
    });
    navigation.navigate("ProductsDetails", {
      partnerId: item?.partnerId,
      productId: item?.productId,
      formId: isLead ? formId : "1",
      proposalNumber: null,
      isLead: isLead,
      currentFormSequence: isLead ? currentFormSequence : 0,
      leadId: isLead ? leadId : "",
    });
  };

  const handleQuickQuoteJourney = (partnerId, productId, item) => {
    navigation.navigate("QuickQuoteJourney", {
      partnerId: partnerId,
      productId: productId,
      productDetails: item,
    });
  };

  const isCompareDisabled = (productId) =>
    !selectedProducts.includes(productId) && selectedProducts.length >= 2;

  const downloadBrochureList = [
    {
      productName: "Activ One Max",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Active_One_Max-Brochure.pdf",
    },
    {
      productName: "Activ One Max +",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Active_One_Max-Brochure.pdf",
    },
    {
      productName: "Activ One VIP",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Active_One_Max-Brochure.pdf",
    },
    {
      productName: "Activ One VIP +",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Active_One_Max-Brochure.pdf",
    },
    {
      productName: "Activ One VYTL",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Active_One_Max-Brochure.pdf",
    },
    {
      productName: "Activ One SAVR",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Active_One_Max-Brochure.pdf",
    },
    {
      productName: "Activ Health Platinum Essential",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Activ-Health-Platinum-Essential-Brochure.pdf",
    },
    {
      productName: "Activ Health Platinum Enhanced",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Activ-Health-Platinum-Essential-Brochure.pdf",
    },
    {
      productName: "Activ Care Classic",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Activ-Care-Brochure.pdf",
    },
    {
      productName: "Activ Health Platinum Premiere",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Activ-Health-Platinum-Premier-Brochure.pdf",
    },
    {
      productName: "Activ Care Standard",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Activ-Care-Brochure.pdf",
    },
    {
      productName: "Activ Care Premiere",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Activ-Care-Brochure.pdf",
    },
    {
      productName: "Activ Fit Plus",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Activ-Fit-Plus-Brochure.pdf",
    },
    {
      productName: "Global Health Secure",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/ABHI_GHS_Product_Brochure.pdf",
    },
    {
      productName: "Super Health Top Up Plan A",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Super-Top-Up-Brochure.pdf",
    },
    {
      productName: "Arogya Sanjeevani",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Arogya-Sanjeevani-brochure.pdf",
    },
    {
      productName: "Activ Secure",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Activ%20Secure_PA_Brochure.pdf",
    },
    {
      productName: "Activ Fit +",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Activ-Fit-Plus-Brochure.pdf",
    },
    {
      productName: "Activ Fit Preferred",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Activ-Fit-Preferred-Brochure.pdf",
    },
    {
      productName: "Super Health Top Up Plan B",
      brochureURL:
        "https://upuat.adityabirlahealth.com/assets/browcher/Super-Top-Up-Brochure.pdf",
    },
  ];

  const downloadBrochure = async (productName) => {
    gaCustomEvent(gaEventName.ProductsDownloadBrochureClick, {
      button_type: gaEventClickName.Button,
      partner_name: productName,
    });
    try {
      setOverlayLoading(true);
      const match = downloadBrochureList.find(
        (item) => item.productName === productName
      );

      if (!match?.brochureURL) {
        Toast.show({
          type: "error",
          position: "bottom",
          text1: "No document URL available for download.",
          visibilityTime: 2000,
          bottomOffset: 80,
        });
        return;
      }

      const fileName = `${productName.replace(/\s+/g, "_")}.pdf`;
      const fileType = "application/pdf";
      const destPath = FileSystem.documentDirectory + fileName;

      const { uri } = await FileSystem.downloadAsync(
        match.brochureURL,
        destPath
      );

      if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

        if (permissions.granted) {
          const directoryUri = permissions.directoryUri;

          const newFileUri =
            await FileSystem.StorageAccessFramework.createFileAsync(
              directoryUri,
              fileName,
              fileType
            );

          const base64Data = await FileSystem.readAsStringAsync(uri, {
            encoding: FileSystem.EncodingType.Base64,
          });

          await FileSystem.writeAsStringAsync(newFileUri, base64Data, {
            encoding: FileSystem.EncodingType.Base64,
          });

          Toast.show({
            type: "success",
            position: "bottom",
            text1: "Downloaded successfully!",
            visibilityTime: 2000,
            bottomOffset: 80,
          });

          return;
        } else {
          Toast.show({
            type: "error",
            position: "bottom",
            text1: "Permission denied.",
            visibilityTime: 2000,
            bottomOffset: 80,
          });
        }
      }

      if (Platform.OS !== "android" && (await Sharing.isAvailableAsync())) {
        await Sharing.shareAsync(uri, {
          mimeType: fileType,
          dialogTitle: "Share Brochure",
        });
      }
    } catch (err) {
      console.error("Error downloading brochure:", err);
      Toast.show({
        type: "error",
        position: "bottom",
        text1: "Something went wrong while downloading",
        visibilityTime: 2000,
        bottomOffset: 80,
      });
    } finally {
      setOverlayLoading(false);
    }
  };

  const renderProduct = ({ item }) => (
    <Product
      title={item?.productName}
      description={item?.productDescription}
      handleBuyNow={() => handleBuyNow(item?.partnerId, item?.productId)}
      handleViewDetails={() => handleViewDetails(item)}
      handleAddToCompare={() => handleAddToCompare(item?.productId)}
      isCompareDisabled={isCompareDisabled(item?.productId)}
      isSelected={selectedProducts?.includes(item?.productId)}
      handleDownloadClick={() => downloadBrochure(item?.productName)}
      isLongPressed={isLongPressed}
      setIsLongPressed={setIsLongPressed}
      handleQuickQuoteJourney={() =>
        handleQuickQuoteJourney(item?.partnerId, item?.productId, item)
      }
      isGetQuoteEnabled={item?.isGetQuoteEnabled}
    />
  );

  const handleBackNavigation = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View
        style={[
          styles.mainContainer,
          { paddingBottom: isLead ? 0 : verticalScale(16) },
        ]}
      >
        <View
          style={{
            width: selectedProducts.length !== 0 ? "55%" : "100%",
          }}
        >
          {isLead ? (
            <Header title={"Products"} onPress={handleBackNavigation} />
          ) : (
            <HeaderWithouIcon title={"Products"} />
          )}
        </View>
        {selectedProducts.length !== 0 ? (
          <TouchableOpacity
            style={[
              styles.compareBtnView,
              selectedProducts.length === 1 && { backgroundColor: "#D3D3D3" },
              { marginTop: isLead ? verticalScale(-15) : 0 },
            ]}
            onPress={() => {
              selectedProducts.length === 2
                ? handleComparebtn()
                : console.log("Please select exactly 2 items to compare.");
            }}
            activeOpacity={selectedProducts.length === 1 ? 1 : 0.5}
          >
            <Text
              style={[
                styles.incText,
                selectedProducts.length === 1 && { color: "#FFF" },
              ]}
            >
              Check Comparison
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>
      <Text style={styles.subheading}>
        Discover our products to insure your health
      </Text>
      <View style={styles.searchContainer}>
        {/* <TouchableOpacity
          style={{ position: "absolute", zIndex: 99, left: "92%", top: "55%" }}
        >
          <MAGNIFY_ICON />
        </TouchableOpacity> */}
        <TextInput
          style={styles.searchInput}
          placeholder="Enter Product Name To Search..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      <OverlayLoadingComponent
        isVisible={overlayLoading}
        errorMessage={"Loading..."}
      />
      {isLoading ? (
        <Loader loading={true} text={loadMssg} />
      ) : quoteData.length === 0 ? (
        // <NoData />
        <NoDataFoundPage />
      ) : (
        <FlatList
          data={filteredData}
          renderItem={renderProduct}
          keyExtractor={(item) => item.productId}
          contentContainerStyle={{
            gap: verticalScale(20),
            paddingBottom: verticalScale(20),
          }}
          testID="productList"
          accessibilityLabel="productList"
          accessible={false}
        />
      )}
    </SafeAreaView>
  );
}
