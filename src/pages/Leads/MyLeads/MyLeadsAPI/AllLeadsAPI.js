import { AgentCodeState } from "../../../../../apollo/GlobalState";
import fetchWithEncryption from "../../../../services/fetchWithEncryption";
import { apisUrls, method } from "../../../../utils/constants";

export const getLeadList = async (payloadData) => {
  // console.log("payload for my lead list-->", payloadData);
  try {
    const response = await fetchWithEncryption(apisUrls.LEAD_LIST, {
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

export const assigneLead = async (selectedAgent, leadNumber) => {
  const payloadData = {
    leadnumber: [leadNumber],
    leadassigne: selectedAgent,
    agentCode: AgentCodeState(),
  };

  try {
    const response = await fetchWithEncryption(apisUrls.LEAD_ASSIGNE, {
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

export const exportLead = async (payloadData) => {
  try {
    const response = await fetchWithEncryption(apisUrls.EXPORT_LEAD, {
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

export const getMyReportingUsers = async () => {
  const bodyData = {
    agentCode: AgentCodeState(),
  };
  try {
    const response = await fetchWithEncryption(apisUrls.GET_REPORTING_USERS, {
      method: method.POST,
      body: JSON.stringify(bodyData),
    });
    if (response.data) {
      return response.data;
    }
  } catch (error) {
    throw new Error(error, " ");
  }
};
