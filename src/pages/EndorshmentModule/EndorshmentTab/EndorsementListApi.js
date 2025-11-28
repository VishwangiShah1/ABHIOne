import { AgentCodeState } from "../../../../apollo/GlobalState";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls, method } from "../../../utils/constants";

export const fetchEndorsementList = async (endorsementPayload) => {
  try {
    let response = await fetchWithEncryption(apisUrls.ENDORSEMENT_LIST, {
      method: method.POST,
      body: JSON.stringify(endorsementPayload),
    });

    if (typeof response === "string") {
      response = JSON.parse(response);
    }

    if (!response?.isSuccess) {
      return [];
    }
    return response?.data || [];
  } catch (error) {
    console.error("API Error:", error.message);
    // throw error;
    return [];
  }
};

export const getDownloadEndorsement = async (payloadData) => {
  try {
    const response = await fetchWithEncryption(apisUrls.ENDORSEMENT_DOWNLOAD, {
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
