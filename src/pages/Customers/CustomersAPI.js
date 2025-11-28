import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls, method } from "../../utils/constants";

export const fetchCustomersData = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.GET_CUSTOMER_LIST, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response?.data;
  } catch (error) {
    console.log("error fetching customer data", error.message);
    return [];
  }
};

export const getProductList = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.PRODUCT_LIST, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response?.data;
  } catch (error) {
    console.error(
      "Error occurred while fetching product list:",
      error.message || error
    );
    throw new Error("Failed to fetch product list. Please try again later.");
  }
};
export const getPolicyBasicDetails = async (payload) => {
  try {
    const response = await fetchWithEncryption(
      apisUrls.GET_POLICY_BASIC_DETAILS,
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

export const getCustomerMember = async (payload) => {
  const APIWithQuery = `${apisUrls.CUSTOMER_MEMBER}?PolicyNumber=${payload.policyNumber}`;
  try {
    const response = await fetchWithEncryption(APIWithQuery, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response?.data;
  } catch (error) {
    console.error(
      "Error occurred while fetching customer member:",
      error.message || error
    );
    throw new Error("Failed to fetch customer member. Please try again later.");
  }
};

export const getClaimDetails = async (payload) => {
  try {
    const response = await fetchWithEncryption(
      apisUrls.GET_CUSTOMERS_CLAIM_DETAILS,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      }
    );

    return response?.data || [];
  } catch (error) {
    console.error(
      "Error occurred while fetching claim Details :",
      error.message || error
    );
  }
};

export const getCustomerService = async (payload) => {
  const APIWithQuery = `${apisUrls.CUSTOMER_SERVICE}?PolicyNumber=${payload.policyNumber}`;
  try {
    const response = await fetchWithEncryption(APIWithQuery, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response?.data;
  } catch (error) {
    console.error(
      "Error occurred while fetching CUSTOMER_SERVICE:",
      error.message || error
    );
    throw new Error(
      "Failed to fetch CUSTOMER_SERVICE. Please try again later."
    );
  }
};

export const getSearchDocument = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.SEARCH_DOCUMENTS, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response || [];
  } catch (error) {
    console.error(
      "Error occurred while fetching SearchDocument :",
      error.message || error
    );
  }
};

export const getSharePolicyKit = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.SHARE_POLICY_KIT, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response?.data || [];
  } catch (error) {
    console.error(
      "Error occurred while fetching SHARE_POLICY_KIT :",
      error.message || error
    );
  }
};

// DOWNNLOAD_POLICY_KIT

export const getDownloadPolicyKit = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.DOWNNLOAD_POLICY_KIT, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response || [];
  } catch (error) {
    console.error(
      "Error occurred while fetching SHARE_POLICY_KIT :",
      error.message || error
    );
  }
};
