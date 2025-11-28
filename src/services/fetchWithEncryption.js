import AsyncStorage from "@react-native-async-storage/async-storage";
import { AgentCodeState } from "../../apollo/GlobalState";
import AesEncryptionService from "./AesEncryptionService";

// List of URLs where encryption is not required (simulating excluded URLs from Angular)
const excludedUrls = [
  "https://affinitycld-uat.adityabirlahealth.com/Axis_redirection_data_new/api/Product/GetSumInsuredList",
  "https://affinitycld-uat.adityabirlahealth.com/Axis_redirection_data_new/api/BranchBanking/GetBBProposalDetailsV2",
];

const fetchWithEncryption = async (
  url,
  options = {},
  sendFullresponse = false
) => {
  const excludedUrls = [
    "/getHealthQuote",
    "/getStates",
    "/getRelationShip",
    "/getPinCode",
    "/getPremiumDetaiks",
    "/getRelations",
    "/v1/SaveBBCommonDraft",
    "/v1/GetBBOTP",
    "/v1/ValidateBBOTP",
    "/v1/HalfQuote",
    "/v1/GetBBPolicyInfoByLeadId",
    "/v1/RedirectAxisBranchBankingRequest",
    "/v1/",
    "/v1/SaveLeadDetails",
    "/v1/GetAllManageLOB",
    "/v1/SaveTSCommonDraft",
    "/v1/CheckLeadExist",
    "/v1/GetTSPolicyInfoByLeadId",
    "/v1/EnquirePaymentDetails",
    "/v1/CapturePayment",
  ];
  const sessionCreationUrls = [
    "/auth/login",
    "/auth/validateotp",
    "/auth/validateadfstoken",
    "/auth/validatecyberarktoken",
    "/auth/validatepassword",
  ];
  const token = await AsyncStorage.getItem("token");
  const sessionID = await AsyncStorage.getItem("sessionId");
  const isExcludedUrl = excludedUrls.some((url_option) =>
    url.includes(url_option)
  );
  const agentCode = AgentCodeState();

  try {
    if (
      options.body &&
      !(options.body instanceof FormData) &&
      options.method === "POST"
    ) {
      const encryptedBody = AesEncryptionService.encrypt(
        JSON.parse(options.body)
      );

      options.body = encryptedBody;
    }

    let headers = {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers":
        "Origin, Content-Type, Accept, Authorization",
      ...options.headers,
    };
    // console.log("token in async storage", token);
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    if (!isExcludedUrl) {
      if (token && agentCode) {
        headers = {
          ...headers,
          Authorization: `Bearer ${token}`,
          SessionId:
            sessionID || "sxyikVIofvJAy/x4eneKh7W9x8utkUt3ai7Tsv/kkH4=",
          AgentCode: agentCode,
        };
      } else {
        console.error("Token, Session ID, or Agent Code is missing");
      }
    }
    const response = await fetch(url, { ...options, headers });
    // Handle response
    const responseData = await response.json();

    // decrypt only if data is a string and looks base64-like
    const shouldDecrypt =
      typeof responseData?.data === "string" &&
      /^[A-Za-z0-9+/=]+$/.test(responseData.data) &&
      responseData.data.length > 0;

    // const decryptedData = AesEncryptionService.decrypt(responseData?.data);
    let dec;
    if (shouldDecrypt) {
      dec = AesEncryptionService.decrypt(responseData.data);
    } else {
      dec = responseData;
    }
    if (dec && typeof dec === "object" && dec?.isSuccess) {
      responseData.data = dec?.data ?? dec;
      responseData.isSuccess = dec?.isSuccess ?? responseData?.isSuccess;
      if (dec.message) responseData.message = dec.message;
      if (dec.statusCode) responseData.statusCode = dec.statusCode;
    } else if (sendFullresponse) {
      if (responseData?.token) {
        await AsyncStorage.setItem("token", responseData.token);
      }
      return dec;
    } else {
      // console.log(url, "url for api error", decryptedData);
      throw new Error(dec?.Message ?? dec?.message ?? "Api Failed");
    }

    // Storing token if available in the response
    if (responseData?.token) {
      // console.log("token: ", responseData.token);
      await AsyncStorage.setItem("token", responseData.token);
    }
    if (
      responseData?.sessionId &&
      sessionCreationUrls.some((url_option) => url.includes(url_option))
    ) {
      await AsyncStorage.setItem("sessionId", responseData?.sessionId);
    }

    return responseData;
  } catch (error) {
    // Handle errors
    console.error(error);
    throw error;
  }
};

export default fetchWithEncryption;
