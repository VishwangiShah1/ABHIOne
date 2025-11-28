import { AgentCodeState } from "../../../../apollo/GlobalState";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls, method } from "../../../utils/constants";

export const getAgentProfileDetails = async (payload) => {
  try {
    //   const payload = { agentCode: AgentCodeState() };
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

export const fetchNotificationList = async () => {
  try {
    const response = await fetchWithEncryption(
      `${apisUrls.NOTIFICATION_LIST}?agentCode=${AgentCodeState()}`,
      {
        method: method.POST,
      }
    );

    const parsedResponse =
      typeof response === "string" ? JSON.parse(response) : response;

    if (parsedResponse?.data) {
      //   console.log("Notification List:", parsedResponse.data);
      return parsedResponse.data;
    } else {
      console.error(
        "Error fetching notifications:",
        parsedResponse?.message || "Unexpected response structure"
      );
    }
  } catch (error) {
    console.error("Error fetching notifications:", error.message);
  }
};

// GET_WIDGET_DATA

export const fetchWidgetData = async (payload) => {
  // console.log("payload for getWidgetData", payload);
  try {
    const response = await fetchWithEncryption(apisUrls.GET_WIDGET_DATA, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    console.error("Error fetching widget data:", error.message);
  }
};

// GET_DASHBOARD_TOP_SELLING_PRODUCT

export const fetchTopSellingProduct = async () => {
  try {
    const response = await fetchWithEncryption(
      apisUrls.GET_DASHBOARD_TOP_SELLING_PRODUCT
    );
    return response?.data;
  } catch (error) {
    console.error("Error fetching top selling product:", error.message);
  }
};

// GET_DUE_RENEWALS

// export const fetchDueRenewals = async () => {
//   try {
//     const response = await fetchWithEncryption(apisUrls.GET_DUE_RENEWALS, {
//       method: method.POST,
//       body: JSON.stringify({
//         AgentCode: AgentCodeState(),
//       }),
//     });
//     return response?.data;
//   } catch (error) {
//     console.error("Error fetching due renewals:", error.message);
//   }
// };

// GET_PERSISTENCY_PERCENTAGE
// export const fetchPersistencyPercentage = async () => {
//   try {
//     const response = await fetchWithEncryption(
//       apisUrls.GET_PERSISTENCY_PERCENTAGE,
//       {
//         method: method.POST,
//         body: JSON.stringify({
//           AgentCode: AgentCodeState(),
//         }),
//       }
//     );
//     return response?.data;
//   } catch (error) {
//     console.error("Error fetching persistency percentage:", error.message);
//   }
// };

// getAgentCategoryDetails
export const getAgentCategoryDetails = async (payload) => {
  try {
    const response = await fetchWithEncryption(
      apisUrls.GET_AGENT_CATEGORY_DETAILS,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      }
    );
    return response?.data;
  } catch (error) {
    console.error("Error fetching agent category details:", error.message);
  }
};

// GET_SEARCH_POLICY_CLAIM
export const getSearchPolicyClaim = async (payload) => {
  try {
    const response = await fetchWithEncryption(
      apisUrls.GET_SEARCH_POLICY_CLAIM,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      }
    );
    return response?.data || [];
  } catch (error) {
    console.log("Error fetching GET_SEARCH_POLICY_CLAIM data: ", error.message);
    return [];
  }
};

// Api for birthdays

export const getCustomersBirthdays = async (payload) => {
  try {
    const response = await fetchWithEncryption(
      apisUrls.GET_CUSTOMERS_BIRTHDAYS,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      }
    );
    return response?.data || [];
  } catch (error) {
    console.log("Error fetching GET_CUSTOMERS_BIRTHDAYS data: ", error.message);
    return [];
  }
};

export const sendBirthdayWishes = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.SEND_BIRTHDAY_WISHES, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    return response?.data || [];
  } catch (error) {
    console.log("Error fetching SEND_BIRTHDAY_WISHES data: ", error.message);
    return [];
  }
};

export const sendBirthdayWishesAll = async (payload) => {
  try {
    const response = await fetchWithEncryption(
      apisUrls.SEND_BIRTHDAY_WISHES_ALL,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      }
    );
    return response?.data || [];
  } catch (error) {
    console.log(
      "Error fetching SEND_BIRTHDAY_WISHES_ALL data: ",
      error.message
    );
    return [];
  }
};
