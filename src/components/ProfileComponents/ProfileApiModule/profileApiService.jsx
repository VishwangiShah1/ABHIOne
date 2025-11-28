// profileApiService.js
import { apisUrls, method } from "../../../utils/constants";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { AgentCodeState } from "../../../../apollo/GlobalState";

export const getAgentProfileDetails = async () => {
  try {
    const payload = { agentCode: AgentCodeState() };
    const response = await fetchWithEncryption(apisUrls.AGENT_PROFILE_DETAILS, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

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

export const updateAgentLanguagePreference = async (payloads) => {
  try {
    const payload = {
      agentCode: AgentCodeState(),
      LanguagePreference: payloads.LanguagePreference,
    };
    console.log("payload", payload);
    const response = await fetchWithEncryption(
      apisUrls.UPDATE_AGENT_LANGUAGE_PREFERENCE,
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

export const getAgentEscalationMatrixDetails = async () => {
  try {
    const payload = { agentCode: AgentCodeState() };
    const response = await fetchWithEncryption(
      apisUrls.GET_ESCALATION_MATRIX_DETAILS,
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
