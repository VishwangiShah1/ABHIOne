import AsyncStorage from "@react-native-async-storage/async-storage";
import { AgentCodeState } from "../../../apollo/GlobalState";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls, method } from "../../utils/constants";

export const getProposalsList = async (payloadData) => {
  // console.log("payload for getProposalsList---->", payloadData);
  try {
    const response = await fetchWithEncryption(apisUrls.GET_PROPOSALS_LIST, {
      method: method.POST,
      body: JSON.stringify(payloadData),
    });
    if (response?.data) {
      return response.data;
    } else {
      console.log("Unexpected response structure");
      return null;
    }
  } catch (error) {
    console.log("Error Fetching data:", error.message);
    throw error;
  }
};

export const fetchProductList = async () => {
  const payloadData = { agentCode: AgentCodeState() };

  try {
    const response = await fetchWithEncryption(apisUrls.PRODUCT_LIST, {
      method: "POST",
      body: JSON.stringify(payloadData),
    });

    if (response?.data) {
      return response.data;
    } else {
      console.log("Unexpected response structure");
      return null;
    }
  } catch (error) {
    console.error("Error fetching data:", error.message);
    throw error;
  }
};

export const getQuoteList = async (payloadData) => {
  try {
    const response = await fetchWithEncryption(apisUrls.GET_QUOTES_LIST, {
      method: method.POST,
      body: JSON.stringify(payloadData),
    });
    if (response?.data) {
      return response.data;
    } else {
      console.log("Unexpected response structure");
      return null;
    }
  } catch (error) {
    console.log("Error Fetching data:", error.message);
    throw error;
  }
};

export const downloadProposalPdf = async (payloadData) => {
  try {
    const response = await fetchWithEncryption(apisUrls.GENERATE_PDF, {
      method: method.POST,
      body: JSON.stringify(payloadData),
    });

    if (response) {
      return response;
    } else {
      console.log("Unexpected response structure");
      return null;
    }
  } catch (error) {
    console.log("Error Fetching data:", error.message);
    throw error;
  }
};

export const fetchShareProposals = async (payloadData) => {
  console.log("payloadData", payloadData);
  try {
    const response = await fetchWithEncryption(apisUrls.SHARE_PROPOSAL, {
      method: method.POST,
      body: JSON.stringify(payloadData),
    });
    console.log("response", response.data);
    return response.data;
  } catch (error) {
    console.log("Error Fetching share proposals data:", error.message);
  }
};
