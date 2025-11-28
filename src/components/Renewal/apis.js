import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls, method } from "../../utils/constants";

export const searchDocument = async (payload) => {
  const url = apisUrls.SEARCH_DOCUMENTS;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response;
  } catch (error) {
    throw new Error(error);
  }
};

// SAVE_ACTION_AUDIT_DATA

export const saveActionAuditData = async (payload) => {
  const url = apisUrls.SAVE_ACTION_AUDIT_DATA;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response?.data;
  } catch (error) {
    throw new Error(error);
  }
};

export const getCpRedirection = async (payload) => {
  const url = apisUrls.RENEWAL_REDIRECTION;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    console.log("error", error);
    throw new Error(error);
  }
};

export const getpaymentdetailsbypolicyno = async (payload) => {
  // console.log("payload for getpaymentdetailsbypolicyno", payload);
  const url = apisUrls.PAYMENT_DETAILS_BYPOLICYNO;
  try {
    const response = await fetchWithEncryption(
      url,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      },
      true
    );
    // console.log("response of getpaymentdetailsbypolicyno--->  ", response);
    return response;
  } catch (error) {
    throw new Error(error);
  }
};

export const getRenewalInfo = async (payload) => {
  const url = apisUrls.RENEWAL_INFO;
  try {
    const response = await fetchWithEncryption(
      url,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      },
      true
    );
    // console.log("info 54   ", response);
    return response;
  } catch (error) {
    throw new Error(error?.message);
  }
};

export const getshareKycApi = async (payload) => {
  const url = apisUrls.SHARE_KYC;

  try {
    const response = await fetchWithEncryption(
      url,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      },
      true
    );
    return response;
  } catch (error) {
    throw new Error(error);
  }
};

export const getAllBankDetails = async (props) => {
  //let control = props[0];

  const url = apisUrls.GET_BANK_NAMES;
  //Demo: Selected Axis
  try {
    const response = await fetchWithEncryption(url, {
      method: "GET",
    });
    return response;
  } catch (error) {
    console.error("Error fetching Bank Names, ", error.message);
  }
};

export const getBankCityDetails = async (payload) => {
  // console.log("info 62   ", payload);
  const url = apisUrls.GET_BANK_CITY_DETAILS;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    // console.log("info 69   ", response);
    return response;
  } catch (error) {
    console.log("info error   ", error?.message, "type ", typeof error);
    throw new Error(error?.message);
  }
};

export const getBankBranchDetails = async (payload) => {
  // console.log("info 62   ", payload);
  const url = apisUrls.GET_BANK_BRANCH_DETAILS;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    // console.log("info 69   ", response);
    return response;
  } catch (error) {
    console.log("info error   ", error?.message, "type ", typeof error);
    throw new Error(error?.message);
  }
};

export const getHalfQuoteApi = async (payload) => {
  console.log("Payload for getHalfQuoteApi---->>>", payload);
  const url = apisUrls.GET_HALF_QUOTE_RENEWAL;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    console.log("response for  getHalfQuoteApi---->>  ", response);
    return response;
  } catch (error) {
    console.log("info error   ", error?.message, "type ", typeof error);
    throw new Error(error?.message);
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

export const skipKycLinkApi = async (payload) => {
  console.log("Payload for skipKycLinkApi---->>>", payload);
  const url = apisUrls.FORCED_KYC_UPDATE;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response;
  } catch (error) {
    // console.error(error.message || "Error running FORCED_KYC_UPDATE Api");
    throw new Error(error.message);
  }
};

export const getUpdateghdDetails = async (payload) => {
  console.log("PAYLOAD  FOR GHD", payload);
  const url = apisUrls.UPDATE_GHD_DETAILS;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    // console.log("get kyc Status API inside: ", response);
    return response;
  } catch (error) {
    console.error("Error running from Api, ", error.message);
  }
};

export const sendRenewalSMS = async (payload) => {
  const url = apisUrls.SEND_RENEWAL_SMS;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response?.data;
  } catch (error) {
    throw new Error(error);
  }
};

export const sendRenewalWhatsappMessage = async (payload) => {
  const url = apisUrls.SEND_RENEWAL_WHATSAPP_SMS;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response?.data;
  } catch (error) {
    throw new Error(error);
  }
};

export const sendRenewalEmail = async (payload) => {
  const url = apisUrls.SEND_RENEWAL_EMAIL;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response;
  } catch (error) {
    throw new Error(error);
  }
};

// SHARE_PAYMENT_LINK
export const sharePaymentLink = async (payload) => {
  const url = apisUrls.SHARE_PAYMENT_LINK;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response;
  } catch (error) {
    throw new Error(error);
  }
};

// Offile payment method
export const offlinePaymentApi = async (payload) => {
  console.log("offlinePaymentApi payload", payload);
  const url = apisUrls.RENEWAL_OFFLINE_PAYMENT;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response;
  } catch (error) {
    throw new Error(error);
  }
};
// PEP update
export const updatePEPApi = async (payload) => {
  const url = apisUrls.UPDATE_PEP;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response;
  } catch (error) {
    throw new Error(error);
  }
};
