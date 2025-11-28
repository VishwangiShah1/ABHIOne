import { AgentCodeDataVar, AgentCodeState } from "../../../apollo/GlobalState";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls, method } from "../../utils/constants";

export const getQuoteSumInsured = async () => {
  const payload = {
    agentCode: AgentCodeState(),
  };

  // console.log("getQuoteSumInsured(): Initiating API call...");

  try {
    const response = await fetchWithEncryption(apisUrls.GET_QUOTES_SI, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (response?.data?.sumInsured) {
      // console.log("getQuoteSumInsured(): Data fetched successfully.");
      return response.data.sumInsured;
    } else {
      console.warn(
        "getQuoteSumInsured(): Response received but sumInsured not found."
      );
      return [];
    }
  } catch (error) {
    throw error;
  }
};

export const fetchTopSellingProductQuotes = async (formData) => {
  const payload = {
    agentCode: AgentCodeState(),
    sumInsured: formData?.sumInsured.toString(),
    quoteData: JSON.stringify(formData?.quoteData),
  };

  try {
    console.log("Calling fetchTopSellingProductQuotes... \n");

    const response = await fetchWithEncryption(
      apisUrls.GET_TOP_SELLING_PRODUCTS,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );

    return response?.data?.products;
  } catch (error) {
    console.error(
      "Unable to fetch data from JARVIS because of: ",
      error.message
    );
    throw error;
  } finally {
    console.log("fetchTopSellingProductQuotes API call executed!!");
  }
};

export const insertOrUpdateAgentCartDetails = async (
  plan,
  proposalNum,
  premiumAmount,
  quoteNumber,
  selectedAddOns,
  formData
) => {
  const payload = {
    agentCode: AgentCodeState(),
    createdBy: AgentCodeState(),
    id: "",
    isFullQouteComplete: false,
    mobileNumber:
      formData?.quoteData?.mobileNumber != null &&
      formData?.quoteData?.mobileNumber,
    modifiedBy: AgentCodeState(),
    planCode: plan?.planCode,
    productCode: plan?.productCode,
    productFeatures: plan?.keyFeatures,
    productId: plan?.productId,
    productName: plan?.productName,
    proposalNum: proposalNum,
    proposerName:
      formData?.quoteData?.proposerName != null
        ? formData?.quoteData?.proposerName
        : "Shourya",
    quoteData: JSON.stringify(formData?.quoteData),
    quoteNumber: quoteNumber,
    selectedAddons: JSON.stringify(selectedAddOns),
    selectedPremiumAmount: Math.round(parseFloat(premiumAmount)),
    subPlanCode: plan?.subPlanCode,
    t1PremiumAmount: Math.round(parseFloat(plan?.tenure1Premium)),
    t2DiscountAmount: plan?.t2DiscountAmount,
    t2PremiumAmount: Math.round(parseFloat(plan?.tenure2Premium)),
    t3DiscountAmount: plan?.t3DiscountAmount,
    t3PremiumAmount: Math.round(parseFloat(plan?.tenure3Premium)),
  };

  try {
    console.log("Calling insertOrUpdateAgentCartDetails... \n");

    const response = await fetchWithEncryption(
      apisUrls.INSERT_UPDATE_AGENT_CART_DETAILS,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    return true;
  } catch (error) {
    console.error(
      "Error in insertOrUpdateAgentCartDetails API call:",
      error.message || error
    );
    return false;
    throw error;
  } finally {
    console.log("insertOrUpdateAgentCartDetails API call executed!!");
  }
};

export const getAgentCartDetails = async (mobileNumber) => {
  const payload = {
    agentCode: AgentCodeState(),
    customerMobileNumber: mobileNumber,
  };

  try {
    console.log("Calling getAgentCartDetails... \n");

    const response = await fetchWithEncryption(
      apisUrls.GET_AGENT_CART_DETAILS,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );

    return response?.data;
  } catch (error) {
    console.error(
      "Error in getAgentCartDetails API call:",
      error.message || error
    );
    throw error;
  } finally {
    console.log("getAgentCartDetails API call executed!!");
  }
};

export const deleteAgentCartItems = async (id) => {
  const payload = {
    agentCode: AgentCodeState(),
    id: id,
  };

  try {
    console.log("Calling deleteAgentCartItems... \n");

    const response = await fetchWithEncryption(
      apisUrls.DELETE_AGENT_CART_ITEMS,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );

    return response?.data;
  } catch (error) {
    console.error(
      "Error in deleteAgentCartItems API call:",
      error.message || error
    );
    throw error;
  } finally {
    console.log("deleteAgentCartItems API call executed!!");
  }
};

// Download Quote
export const downloadQuote = async (payload) => {
  try {
    console.log("Calling downloadQuote... \n");

    const response = await fetchWithEncryption(apisUrls.DOWNLOAD_QUOTE, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    return response?.data;
  } catch (error) {
    console.error("Error in downloadQuote API:", error.message || error);
    throw error;
  }
};

export const getQuoteRelationShipViaPolicyType = async (policyType) => {
  const payload = { policyType: policyType };
  try {
    const response = await fetchWithEncryption(
      apisUrls.QUOTE_RELATIONSHIP_VIA_POLICYTYPE,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      }
    );

    return response?.data;
  } catch (error) {
    console.error(
      "Error in getQuoteRelationShipViaPolicyType API call: ",
      error.message || error
    );
    throw error;
  }
};

export const getProductFeaturesFormData = async (productId) => {
  const payload = {
    productId: productId,
    partnerId: AgentCodeDataVar()?.partnerId,
  };

  try {
    console.log("Calling getProductFeaturesFormData... \n");

    const response = await fetchWithEncryption(
      apisUrls.GET_PRODUCT_FEATURES_FORM_DATA,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );

    return response?.data ? JSON?.parse(response?.data) : [];
  } catch (error) {
    console.error(
      "Error in getProductFeaturesFormData API call:",
      error.message || error
    );
    throw error;
  } finally {
    console.log("getProductFeaturesFormData API call executed!!");
  }
};
