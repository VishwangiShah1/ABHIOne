import { Alert } from "react-native";
import { AgentCodeState } from "../../../apollo/GlobalState";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls, method } from "../../utils/constants";

export const getAgentPerformanceDetails = async () => {
  try {
    const payload = { agentCode: AgentCodeState() };
    const response = await fetchWithEncryption(
      apisUrls.GET_PERFORMANCE_DETAILS,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      }
    );

    if (response) {
      return response?.data;
    } else {
      throw new Error(response?.data?.message || "Something went wrong");
    }
  } catch (error) {
    console.error("Error fetching agent details:", {
      error: error.message,
      stack: error.stack,
    });
    throw error;
  }
};

export const fetchCommissionStatement = async (year, month, cycle) => {
  try {
    const payload = {
      year,
      month,
      cycle,
      agentCode: AgentCodeState(),
      type: "CommissionStatement",
    };

    const response = await fetchWithEncryption(apisUrls.DOCUMENTSEARCH, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    if (response?.data?.searchResponse?.length) {
      // console.log("document search response: ", response?.data?.searchResponse);
      return response.data.searchResponse;
    } else {
      throw new Error(
        response?.data?.message || "Failed to fetch commission statement."
      );
    }
  } catch (error) {
    console.log("Error:", error.message);
    throw error;
  }
};

export const DocumentDownload = async (documents) => {
  try {
    const payload = {
      agentCode: AgentCodeState(),
      downloadRequest: documents.map((doc) => {
        return {
          omniDocImageIndex: doc.omniDocIndex,
          fileName: doc.fileName,
        };
      }),
    };

    const response = await fetchWithEncryption(apisUrls.DOCUMENT_DOWNLOAD, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    if (response?.data) {
      // console.log("document upload", response?.data);
      return response?.data;
    } else {
      throw new Error(
        response?.data?.message ||
          "There is no Commission Statement to Dwonload"
      );
    }
  } catch (error) {
    console.error("Error downloading commission statement:", {
      error: error.message,
      stack: error.stack,
    });
    throw error;
  }
};
