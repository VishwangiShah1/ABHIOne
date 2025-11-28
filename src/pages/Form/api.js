import AsyncStorage from "@react-native-async-storage/async-storage";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls, method } from "../../utils/constants";
import Toast from "react-native-toast-message";

export const sendOTP = async (payload) => {
  const url = apisUrls.SEND_DECLARATION_OTP;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    // console.error("Error running DECLARATION OTP: ", error.message);
    throw new Error(error.message);
  }
};

export const sendCisLink = async (payload) => {
  const url = apisUrls.SEND_CIS_LINK;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response;
  } catch (error) {
    // console.error("Error running sendCisLink Api, ", error.message);
    throw new Error(error.message);
  }
};

export const verifyOTP = async (payload) => {
  const url = apisUrls.DECLARATION_VALIDATE_OTP;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    // console.error("Error Validating DECLARATION OTP: ", error.message);
    throw new Error(error.message);
  }
};
export const sendEmailLink = async (payload) => {
  const url = apisUrls.EMAIL_LINK;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    // console.error("Error sending email link: ", error.message);
    throw new Error(error.message);
  }
};

export const getVerifylink = async (payload) => {
  const url = apisUrls.VERIFY_LINK;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    // console.error("Error Verifying: ", error.message);
    throw new Error(error.message);
  }
};

export const sharePaymentLink = async (payload) => {
  const url = apisUrls.SHARE_PAYMENT_LINK;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    // console.error("Error running juspay Api, ", error.message);
    throw new Error(error.message);
  }
};
export const jusPayApi = async (payload) => {
  const url = apisUrls.JUSPAY_ORDER;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    // console.error("Error running juspay Api, ", error.message);
    throw new Error(error.message);
  }
};

export const uploadDocument = async (payload) => {
  const token = await AsyncStorage.getItem("token");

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
    // console.log("response ----<><<< ", response);
    return response;
  } catch (error) {
    console.error("Error running Upload document Api:", error.message);
    throw error;
  }
};

export const insertProposerDocumentId = async (payload) => {
  const url = apisUrls.INSERT_PROPOSER_DOCUMENT_ID;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    console.error(
      error.message || "Error running insertProposerDocumentId Api "
    );
    throw error;
  }
};

export const insertProposerDocuments = async (payload) => {
  const url = apisUrls.INSERT_PROPOSER_DOCUMENTS;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response;
  } catch (error) {
    console.error("Error running insertProposerDocuments API", error.message);
    throw error;
  }
};

export const pennyDropVerificationViaOcr = async (payload) => {
  const url = apisUrls.PENNY_DROP_VERIFICATION_VIA_OCR;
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
    console.error(
      "Error running pennyDropVerificationViaOcr Api ",
      error.message
    );
    throw error;
  }
};

export const pennyDropVerification = async (payload) => {
  const url = apisUrls.PENNY_DROP_VERIFICATION;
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
    console.error("Error running pennyDropVerification Api ", error.message);
    throw error;
  }
};

export const insertFullQuoteJsonApi = async (payload) => {
  const url = apisUrls.INSERT_FULL_QUOTE_JSON;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    // console.error("Error insertfullquotejson Api, ", error.message);
    throw new Error(error.message);
  }
};
export const getHalfQuote = async (payload) => {
  const url = apisUrls.GET_HALF_QUOTE;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    console.error("Error Half Quote Api, ", error.message);
    throw new Error(error.message);
  }
};

export const getFullQuoteViaOfflinePayment = async (payload) => {
  const url = apisUrls.GET_FULL_QUOTE_VIA_OFFLINE_PAYMENT;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response;
  } catch (error) {
    console.error("Error Calling Api, ", error.message);
    throw new Error(error.message);
  }
};

export const getPaymentDetailsByProposalNo = async (payload) => {
  const url = apisUrls.GET_PAYMENT_DETAILS_BY_PROPOSAL_NO;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response;
  } catch (error) {
    // console.error("Error Calling Api, ", error);
    throw new Error(error.message);
  }
};

// Form Sequence api
export const getFormSequence = async (partnerId, productId) => {
  const bodyData = { partnerId: partnerId, productId: productId };
  try {
    console.log("Calling getFormSequence() API...");
    const response = await fetchWithEncryption(apisUrls.FORMSEQUENCE, {
      method: method.POST,
      body: JSON.stringify(bodyData),
    });
    console.log("Executed getFormSequence() API...");
    return response?.data;
  } catch (error) {
    console.log("Error fetching form Sequence", error.message);
  }
};

export const getForm = async (payload) => {
  const url = apisUrls.GET_FORM;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response;
  } catch (error) {
    console.log("Error fetching get form", error.message);
  }
};
export const insertOrUpdateFormData = async (payload) => {
  const url = apisUrls.SAVE_UPDATE_FORM_DATA;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response;
  } catch (error) {
    console.log("Error fetching get form", error.message);
  }
};

export const shareKycLink = async (payload) => {
  const url = apisUrls.SHARE_KYC;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    console.error("Error running shareKycLink Api, ", error.message);
  }
};

export const skipKycLinkApi = async (payload) => {
  const url = apisUrls.FORCED_KYC_UPDATE;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    // console.error(error.message || "Error running FORCED_KYC_UPDATE Api");
    throw new Error(error.message);
  }
};

export const initiateKycURL = async (payload) => {
  const url = apisUrls.GET_KYC_URL;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    console.error("Error running initiateKycURL Api, ", error.message);
  }
};

export const getKycStatusApi = async (payload) => {
  const url = apisUrls.GET_KYC_STATUS;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    // console.log("get kyc Status API inside: ", response);
    return response?.data;
  } catch (error) {
    console.error("Error running getKycStatus Api, ", error.message);
  }
};

export const getBankCity = async (payload) => {
  const url = apisUrls.GET_BANK_CITY_DETAILS;

  try {
    const response = await fetchWithEncryption(url, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    console.error("Error fetching Bank City, ", error.message);
  }
};

export const getBranchDetails = async (payload) => {
  const url = apisUrls.GET_BANK_BRANCH_DETAILS;

  try {
    const response = await fetchWithEncryption(url, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    console.error("Error fetching Bank Branch, ", error.message);
  }
};

export const getBankDetailsViaIfscCode = async (payload) => {
  const url = apisUrls.GET_BANK_DETAILS_VIA_IFSC;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    console.log("Error getting details via ifsc", error.message);
  }
};

export const feedbackApi = async (payload) => {
  const url = apisUrls.FEEDBACK;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    // console.error("Error submiting feedback, ", error.message);
    throw new Error(error.message);
  }
};

export const getPinCodeByCity = async (payload) => {
  const url = apisUrls.GET_PINCODE_AND_SI_DETAILS;
  try {
    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response;
  } catch (error) {
    throw new Error(error.message || "Error fetching pincode details by city.");
  }
};
