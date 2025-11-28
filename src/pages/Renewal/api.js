import AsyncStorage from "@react-native-async-storage/async-storage";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls, method } from "../../utils/constants";

export const getRenewalList = async (payload) => {
  // console.log("payload for products in renewals --->", payload);
  try {
    const response = await fetchWithEncryption(apisUrls.RENEWAL_LIST, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response?.data;
  } catch (error) {
    console.error("Error in getRenewalList", error.message);
    return [];
  }
};

export const getProductList = async (payload) => {
  try {
    const response = await fetchWithEncryption(
      apisUrls.GET_RENEWAL_PRODUCTLIST,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      }
    );

    return response?.data;
  } catch (error) {
    console.error(
      "Error occurred while fetching product list:",
      error.message || error
    );
    throw new Error("Failed to fetch product list. Please try again later.");
  }
};

export const uploadDocument = async (payload) => {
  const token = await AsyncStorage.getItem("token");
  console.log("payload in upload document=====>>>", payload);

  const headers = {
    Authorization: token ? `Bearer ${token}` : "",
    "Content-Type": "multipart/form-data",
  };

  try {
    const response = await fetchWithEncryption(apisUrls.UPLOAD_DOCUMENT, {
      method: "POST",
      body: payload,
      headers,
    });
    console.log("response ----<><<< ", response);
    return response;
  } catch (error) {
    console.error("Error running Upload document Api:", error.message);
    throw error;
  }
};
